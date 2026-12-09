import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handleContact, handleContactRequest } from '../lib/contact.ts';

const valid = { firstName: 'Test', lastName: 'Visitor', email: 'visitor@example.com', message: 'A test message.' };
const origin = 'https://www.alexandrucojescu.com';
const prodEnv = {
  VERCEL_ENV: 'production',
  RESEND_API_KEY: 're_test_placeholder',
  RESEND_FROM_EMAIL: 'portfolio@example.com',
  YOUR_EMAIL: 'owner@example.com',
  CONTACT_RATE_LIMIT_ID: 'portfolio-contact',
};

function request(body = valid, headers = {}) {
  return new Request(`${origin}/api/contact`, {
    method: 'POST',
    headers: { origin, 'content-type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

function services(overrides = {}) {
  const sent = [];
  return { allowedOrigin: origin, enabled: true, isRateLimited: async () => false, deliver: async (data) => { sent.push(data); }, sent, ...overrides };
}

test('valid submission is normalized and delivered once without exposing provider data', async () => {
  const s = services();
  const response = await handleContact(request({ ...valid, firstName: '  Test  ', email: '  visitor@example.com  ' }), s);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true });
  assert.equal(s.sent.length, 1);
  assert.equal(s.sent[0].firstName, 'Test');
  assert.equal(s.sent[0].email, 'visitor@example.com');
  assert.equal(response.headers.get('cache-control'), 'no-store');
});

for (const [name, body] of Object.entries({
  null: null,
  missing: {},
  email: { ...valid, email: 'bad' },
  name: { ...valid, firstName: 'Test\nHeader' },
  message: { ...valid, message: ' '.repeat(10) },
  long: { ...valid, message: 'a'.repeat(5001) },
  unknown: { ...valid, recipient: 'another@example.com' },
})) {
  test(`rejects invalid ${name} without delivery`, async () => {
    const s = services();
    assert.equal((await handleContact(request(body), s)).status, 400);
    assert.equal(s.sent.length, 0);
  });
}

test('rejects malformed JSON and oversized bodies with and without Content-Length', async () => {
  const s = services();
  assert.equal((await handleContact(request('{'), s)).status, 400);
  assert.equal((await handleContact(request('a'.repeat(24001)), s)).status, 413);
  assert.equal((await handleContact(request(valid, { 'content-length': '24001' }), s)).status, 413);
  assert.equal(s.sent.length, 0);
});

test('rejects cross-origin and non-JSON requests', async () => {
  const s = services();
  for (const headers of [{ origin: 'https://other.example' }, { origin: '' }, { 'sec-fetch-site': 'cross-site' }]) {
    assert.equal((await handleContact(request(valid, headers), s)).status, 403);
  }
  assert.equal((await handleContact(request(valid, { 'content-type': 'text/plain' }), s)).status, 415);
  assert.equal(s.sent.length, 0);
});

test('honeypot does not send mail', async () => {
  const s = services();
  assert.equal((await handleContact(request({ ...valid, website: 'https://example.com' }), s)).status, 200);
  assert.equal(s.sent.length, 0);
});

test('rate limiting returns 429 and never sends mail', async () => {
  const s = services({ isRateLimited: async () => true });
  const response = await handleContact(request(), s);
  assert.equal(response.status, 429);
  assert.equal(response.headers.get('retry-after'), '600');
  assert.equal(s.sent.length, 0);
});

test('configuration and rate-limit outages fail closed', async () => {
  for (const overrides of [{ enabled: false }, { isRateLimited: async () => { throw new Error('private detail'); } }]) {
    const s = services(overrides);
    const response = await handleContact(request(), s);
    assert.equal(response.status, 503);
    assert.equal(s.sent.length, 0);
    assert.ok(!(await response.text()).includes('private detail'));
  }
});

test('delivery failures return a generic error', async () => {
  const s = services({ deliver: async () => { throw new Error('private provider detail'); } });
  const response = await handleContact(request(), s);
  assert.equal(response.status, 502);
  assert.ok(!(await response.text()).includes('private provider detail'));
});

test('endpoint adapter disables delivery outside production and when configuration is incomplete', async () => {
  let rateChecks = 0;
  let fetches = 0;
  for (const env of [
    { ...prodEnv, VERCEL_ENV: 'preview' },
    { ...prodEnv, VERCEL_ENV: undefined },
    { ...prodEnv, RESEND_API_KEY: '' },
    { ...prodEnv, CONTACT_RATE_LIMIT_ID: '' },
  ]) {
    const req = new Request('http://localhost:3000/api/contact', {
      method: 'POST',
      headers: { origin: env.VERCEL_ENV === 'production' ? origin : 'http://localhost:3000', 'content-type': 'application/json' },
      body: JSON.stringify(valid),
    });
    const res = await handleContactRequest(req, {
      env,
      allowedSiteUrl: origin,
      checkRateLimit: async () => { rateChecks++; return { rateLimited: false }; },
      fetchImpl: async () => { fetches++; return new Response('{}', { status: 200 }); },
    });
    assert.equal(res.status, 503);
  }
  assert.equal(rateChecks, 0);
  assert.equal(fetches, 0);

  // Local loopback IP origin matches Host header when Next.js binds 127.0.0.1 while request.url uses localhost
  const loopbackReq = new Request('http://localhost:3102/api/contact', {
    method: 'POST',
    headers: { host: '127.0.0.1:3102', origin: 'http://127.0.0.1:3102', 'content-type': 'application/json' },
    body: JSON.stringify(valid),
  });
  const loopbackRes = await handleContactRequest(loopbackReq, {
    env: { ...prodEnv, VERCEL_ENV: undefined },
    allowedSiteUrl: origin,
    checkRateLimit: async () => ({ rateLimited: false }),
    fetchImpl: async () => new Response('{}', { status: 200 }),
  });
  assert.equal(loopbackRes.status, 503);
});

test('endpoint adapter enforces production origin, firewall errors, and plain-text Resend payload', async () => {
  const rateCalls = [];
  const fetchCalls = [];
  const okRes = await handleContactRequest(request(), {
    env: prodEnv,
    allowedSiteUrl: origin,
    checkRateLimit: async (id, options) => {
      rateCalls.push({ id, timeout: options?.timeout, hasRequest: options?.request instanceof Request });
      return { rateLimited: false };
    },
    fetchImpl: async (url, init) => {
      fetchCalls.push({ url, init });
      return new Response(JSON.stringify({ id: 'email_123' }), { status: 200 });
    },
  });
  assert.equal(okRes.status, 200);
  assert.deepEqual(rateCalls, [{ id: 'portfolio-contact', timeout: 1500, hasRequest: true }]);
  assert.equal(fetchCalls.length, 1);
  assert.equal(fetchCalls[0].url, 'https://api.resend.com/emails');
  assert.equal(fetchCalls[0].init.headers.Authorization, 'Bearer re_test_placeholder');
  const sentBody = JSON.parse(fetchCalls[0].init.body);
  assert.equal(sentBody.from, 'portfolio@example.com');
  assert.deepEqual(sentBody.to, ['owner@example.com']);
  assert.equal(sentBody.reply_to, 'visitor@example.com');
  assert.equal(sentBody.html, undefined);
  assert.ok(sentBody.text.includes('Name: Test Visitor'));

  const fwErrorRes = await handleContactRequest(request(), {
    env: prodEnv,
    allowedSiteUrl: origin,
    checkRateLimit: async () => ({ rateLimited: false, error: 'not-found' }),
    fetchImpl: async () => { throw new Error('must not fetch'); },
  });
  assert.equal(fwErrorRes.status, 503);

  const resendErrRes = await handleContactRequest(request(), {
    env: prodEnv,
    allowedSiteUrl: origin,
    checkRateLimit: async () => ({ rateLimited: false }),
    fetchImpl: async () => new Response('upstream secret error', { status: 500 }),
  });
  assert.equal(resendErrRes.status, 502);
  assert.ok(!(await resendErrRes.text()).includes('upstream secret error'));
});
