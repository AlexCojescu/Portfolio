import { contactSchema } from "./schemas.ts";
import type { z } from "zod";

export type ContactData = z.infer<typeof contactSchema>;
export type ContactServices = {
  allowedOrigin: string;
  enabled: boolean;
  isRateLimited: (request: Request) => Promise<boolean>;
  deliver: (data: ContactData) => Promise<void>;
};

export type RateLimitCheck = (
  rateLimitId: string,
  options?: { request?: Request; timeout?: number },
) => Promise<{ rateLimited: boolean; error?: string }>;

export type ContactEndpointDeps = {
  env: Record<string, string | undefined>;
  allowedSiteUrl: string;
  checkRateLimit: RateLimitCheck;
  fetchImpl?: typeof fetch;
};

const MAX_BODY_BYTES = 24_000;
const reply = (status: number, error?: string) => Response.json(
  error ? { error } : { success: true },
  { status, headers: { "Cache-Control": "no-store", ...(status === 429 ? { "Retry-After": "600" } : {}) } },
);

// Limit streamed bytes too: Content-Length is not trusted and may be absent.
async function readBody(request: Request) {
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) throw new RangeError();
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new RangeError();
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const body = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { body.set(chunk, offset); offset += chunk.length; }
  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(body));
}

export async function handleContact(request: Request, services: ContactServices) {
  if (request.headers.get("origin") !== services.allowedOrigin ||
      request.headers.get("sec-fetch-site") === "cross-site") {
    return reply(403, "Request not allowed.");
  }
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return reply(415, "Use application/json.");
  }
  let body: unknown;
  try { body = await readBody(request); }
  catch (error) { return reply(error instanceof RangeError ? 413 : 400, "Invalid request body."); }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return reply(400, "Please check the form fields and message length.");
  // Honeypot: no delivery and no indication to automated submitters.
  if (parsed.data.website) return reply(200);
  if (!services.enabled) return reply(503, "Contact form is temporarily unavailable. Please use the email listed below.");
  try {
    if (await services.isRateLimited(request)) return reply(429, "Too many requests. Please try again in 10 minutes.");
  } catch {
    // Fail closed: a rate-limit outage must not enable unlimited email sending.
    return reply(503, "Contact form is temporarily unavailable. Please try again later.");
  }
  try {
    await services.deliver(parsed.data);
    return reply(200);
  } catch {
    return reply(502, "Unable to send your message. Please try again later.");
  }
}

export function handleContactRequest(request: Request, deps: ContactEndpointDeps) {
  const { RESEND_API_KEY, RESEND_FROM_EMAIL, YOUR_EMAIL, CONTACT_RATE_LIMIT_ID, VERCEL_ENV } = deps.env;
  // Build, local development and previews do not require or use email credentials.
  const enabled = VERCEL_ENV === "production" &&
    Boolean(RESEND_API_KEY && RESEND_FROM_EMAIL && YOUR_EMAIL && CONTACT_RATE_LIMIT_ID);
  const urlOrigin = new URL(request.url).origin;
  const host = request.headers.get("x-forwarded-host")?.split(",")[0].trim() || request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto")?.split(",")[0].trim() || new URL(request.url).protocol.replace(":", "");
  const nonProdOrigin = host && (proto === "http" || proto === "https") ? `${proto}://${host}` : urlOrigin;
  const allowedOrigin = VERCEL_ENV === "production" ? deps.allowedSiteUrl : nonProdOrigin;
  const fetchImpl = deps.fetchImpl ?? fetch;

  return handleContact(request, {
    allowedOrigin,
    enabled,
    isRateLimited: async (req) => {
      const result = await deps.checkRateLimit(CONTACT_RATE_LIMIT_ID!, { request: req, timeout: 1500 });
      if (result.error) throw new Error("Rate limit unavailable");
      return result.rateLimited;
    },
    deliver: async (data) => {
      const response = await fetchImpl("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Authorization": `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          from: RESEND_FROM_EMAIL,
          to: [YOUR_EMAIL],
          reply_to: data.email,
          subject: `Portfolio contact: ${data.firstName} ${data.lastName}`,
          // Plain text avoids interpreting user-supplied HTML in email clients.
          text: `Name: ${data.firstName} ${data.lastName}\nEmail: ${data.email}\n\n${data.message}`,
        }),
      });
      if (!response.ok) throw new Error("Email provider rejected delivery");
    },
  });
}
