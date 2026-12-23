import { NextResponse } from "next/server";
import { contactRequestSchema } from "@/lib/schemas";
import {
  checkRateLimit,
  getMailConfig,
  sendContactNotification,
  verifyConstantTimeSecret,
} from "@/lib/contact-email";

const MAX_BODY_BYTES = 16 * 1024;
const RESEND_OFFICIAL_TEST_SINK = "delivered@resend.dev";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function GET() {
  const { configured } = getMailConfig();
  return NextResponse.json(
    {
      status: "ok",
      service: "contact-email",
      configured,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function POST(request: Request) {
  const rawBody = await request.text();
  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Payload too large." },
      { status: 413 }
    );
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Authenticated post-deploy smoke test (never emails YOUR_EMAIL)
  const smokeSecretHeader = request.headers.get("x-contact-smoke-test");
  const isSmokeTest = verifyConstantTimeSecret(
    smokeSecretHeader,
    process.env.CONTACT_SMOKE_TEST_SECRET
  );

  if (smokeSecretHeader && !isSmokeTest) {
    return NextResponse.json(
      { error: "Invalid smoke test credentials." },
      { status: 401 }
    );
  }

  if (!isSmokeTest) {
    const ip = getClientIp(request);
    const rate = checkRateLimit(ip);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a few minutes and try again." },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }
  }

  const parsed = contactRequestSchema.safeParse(parsedJson);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Invalid form fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  // Honeypot check: bots fill the hidden "website" field
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({ ok: true, id: "accepted" }, { status: 200 });
  }

  if (isSmokeTest && request.headers.get("x-contact-smoke-mode") === "dry-run") {
    const { configured } = getMailConfig();
    if (!configured) {
      return NextResponse.json(
        { ok: false, error: "Mail environment variables are not configured." },
        { status: 503, headers: { "Retry-After": "300" } }
      );
    }
    return NextResponse.json(
      { ok: true, mode: "dry-run", configured: true },
      { status: 200 }
    );
  }

  const result = await sendContactNotification(parsed.data, {
    overrideRecipient: isSmokeTest ? RESEND_OFFICIAL_TEST_SINK : undefined,
  });

  if (!result.ok) {
    return NextResponse.json(
      { error: result.error },
      {
        status: 503,
        headers: { "Retry-After": "300" },
      }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      id: result.id,
      ...(result.deduplicated ? { deduplicated: true } : {}),
      ...(isSmokeTest ? { mode: "smoke-test" } : {}),
    },
    { status: 200 }
  );
}
