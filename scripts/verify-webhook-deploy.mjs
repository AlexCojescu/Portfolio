#!/usr/bin/env node
/**
 * Post-deploy automated verification for the contact/notification endpoint.
 * Usage:
 *   DEPLOY_URL=https://www.alexandrucojescu.com node scripts/verify-webhook-deploy.mjs
 * Optional env:
 *   CONTACT_SMOKE_TEST_SECRET=...   (verifies authenticated smoke test)
 *   SMOKE_SEND_RESEND=1             (sends a test email to Resend's delivered@resend.dev sink)
 */

const baseUrl = (
  process.env.DEPLOY_URL || "https://www.alexandrucojescu.com"
).replace(/\/+$/, "");
const smokeSecret = process.env.CONTACT_SMOKE_TEST_SECRET?.trim();
const sendLiveResend = process.env.SMOKE_SEND_RESEND === "1";

async function main() {
  const endpoint = `${baseUrl}/api/contact`;
  console.log(`Verifying deployed contact endpoint: ${endpoint}`);

  // 1. Health check (GET)
  const getRes = await fetch(endpoint, { method: "GET" });
  if (getRes.status !== 200) {
    throw new Error(`GET ${endpoint} returned HTTP ${getRes.status}`);
  }
  const health = await getRes.json();
  if (health.status !== "ok") {
    throw new Error(`Unexpected health payload: ${JSON.stringify(health)}`);
  }
  if (!health.configured) {
    throw new Error(
      `Deployed endpoint reports mail env vars are NOT configured: ${JSON.stringify(health)}`
    );
  }
  console.log("  [PASS] GET /api/contact healthy & mail env vars configured");

  // 2. Validation check (POST empty body -> 400)
  const badRes = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({}),
  });
  if (badRes.status !== 400) {
    throw new Error(
      `POST ${endpoint} with empty body returned HTTP ${badRes.status}, expected 400`
    );
  }
  console.log("  [PASS] POST /api/contact rejects malformed input with 400");

  // 3. Unauthorized smoke header rejected with 401
  const badAuthRes = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-contact-smoke-test": "invalid-smoke-token",
    },
    body: JSON.stringify({
      firstName: "Deploy",
      lastName: "Check",
      email: "deploy-check@example.com",
      message: "Unauthorized probe",
    }),
  });
  if (badAuthRes.status !== 401) {
    throw new Error(
      `Invalid smoke header returned HTTP ${badAuthRes.status}, expected 401`
    );
  }
  console.log("  [PASS] Invalid smoke test header rejected with 401");

  // 4. Optional authenticated smoke test (dry-run or delivered@resend.dev sink)
  if (smokeSecret) {
    const mode = sendLiveResend ? "resend" : "dry-run";
    const deployId =
      process.env.GITHUB_SHA?.slice(0, 12) || `manual-${Date.now()}`;
    const smokeRes = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-contact-smoke-test": smokeSecret,
        "x-contact-smoke-mode": mode,
      },
      body: JSON.stringify({
        firstName: "Deploy",
        lastName: "SmokeTest",
        email: "smoke-test@alexandrucojescu.com",
        message: `Automated post-deploy verification (${deployId})`,
        submissionId: `deploy-${deployId}`,
      }),
    });
    const smokeBody = await smokeRes.json().catch(() => ({}));
    if (smokeRes.status !== 200 || !smokeBody.ok) {
      throw new Error(
        `Authenticated smoke test (${mode}) failed: HTTP ${smokeRes.status} ${JSON.stringify(smokeBody)}`
      );
    }
    console.log(
      `  [PASS] Authenticated smoke test (${mode}) succeeded: ${JSON.stringify(smokeBody)}`
    );
  } else {
    console.log(
      "  [INFO] CONTACT_SMOKE_TEST_SECRET not set; skipped authenticated Resend sink check."
    );
  }

  console.log("Post-deploy contact endpoint verification PASSED.");
}

main().catch((err) => {
  console.error("Post-deploy verification FAILED:", err);
  process.exit(1);
});
