import "server-only";

import crypto from "node:crypto";
import { Resend } from "resend";
import { ContactRequestPayload } from "@/lib/schemas";

export interface EmailClient {
  emails: {
    send: (
      payload: {
        from: string;
        to: string[];
        replyTo?: string;
        subject: string;
        html: string;
        text: string;
      },
      options?: { idempotencyKey?: string }
    ) => Promise<{
      data: { id: string } | null;
      error: { message?: string; name?: string; statusCode?: number } | null;
    }>;
  };
}

export type SendNotificationResult =
  | { ok: true; id: string; deduplicated?: boolean }
  | { ok: false; status: 503; error: string };

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function formatHtmlParagraph(value: string): string {
  return escapeHtml(value).replace(/\r?\n/g, "<br />");
}

export function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n\0]+/g, " ").trim();
}

export function buildIdempotencyKey(
  payload: Pick<
    ContactRequestPayload,
    "submissionId" | "email" | "firstName" | "lastName" | "message"
  >
): string {
  if (payload.submissionId) {
    return `contact-${payload.submissionId}`.slice(0, 256);
  }

  // Deterministic fallback hash within a 1-hour bucket if client omitted submissionId
  const hourBucket = Math.floor(Date.now() / (60 * 60 * 1000));
  const digest = crypto
    .createHash("sha256")
    .update(
      `${hourBucket}:${payload.email.toLowerCase()}:${payload.firstName}:${payload.lastName}:${payload.message}`
    )
    .digest("hex")
    .slice(0, 32);
  return `contact-hash-${digest}`;
}

export function buildContactEmailContent(
  input: ContactRequestPayload,
  env: { fromEmail: string; toEmail: string }
) {
  const safeFirstName = sanitizeHeaderValue(input.firstName);
  const safeLastName = sanitizeHeaderValue(input.lastName);
  const safeTopic = input.topic ? sanitizeHeaderValue(input.topic) : "";
  const safeReplyTo = sanitizeHeaderValue(input.email);
  const hasValidReplyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(safeReplyTo);

  const subject = sanitizeHeaderValue(
    safeTopic
      ? `[${safeTopic}] New Contact Form Submission from ${safeFirstName} ${safeLastName}`
      : `New Contact Form Submission from ${safeFirstName} ${safeLastName}`
  );

  const topicHtmlRow = safeTopic
    ? `<p style="margin: 0 0 8px;"><strong>Topic:</strong> ${escapeHtml(safeTopic)}</p>`
    : "";

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #111827; line-height: 1.6;">
      <h2 style="margin: 0 0 16px;">New Contact Form Submission</h2>
      <p style="margin: 0 0 8px;"><strong>Name:</strong> ${escapeHtml(input.firstName)} ${escapeHtml(input.lastName)}</p>
      <p style="margin: 0 0 8px;"><strong>Email:</strong> ${escapeHtml(input.email)}</p>
      ${topicHtmlRow}
      <p style="margin: 16px 0 8px;"><strong>Message:</strong></p>
      <div style="padding: 12px 16px; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px;">
        ${formatHtmlParagraph(input.message)}
      </div>
    </div>
  `.trim();

  const text = [
    "New Contact Form Submission",
    "",
    `Name: ${input.firstName} ${input.lastName}`,
    `Email: ${input.email}`,
    ...(safeTopic ? [`Topic: ${safeTopic}`] : []),
    "",
    "Message:",
    input.message,
  ].join("\n");

  return {
    from: `Portfolio Contact <${sanitizeHeaderValue(env.fromEmail)}>`,
    to: [sanitizeHeaderValue(env.toEmail)],
    ...(hasValidReplyTo ? { replyTo: safeReplyTo } : {}),
    subject,
    html,
    text,
  };
}

export function getMailConfig(env: NodeJS.ProcessEnv = process.env) {
  const apiKey = env.RESEND_API_KEY?.trim();
  const fromEmail = env.RESEND_FROM_EMAIL?.trim();
  const toEmail = env.YOUR_EMAIL?.trim();
  return {
    apiKey,
    fromEmail,
    toEmail,
    configured: Boolean(apiKey && fromEmail && toEmail),
  };
}

export async function sendContactNotification(
  input: ContactRequestPayload,
  options?: {
    client?: EmailClient;
    env?: NodeJS.ProcessEnv;
    overrideRecipient?: string;
  }
): Promise<SendNotificationResult> {
  const env = options?.env ?? process.env;
  const config = getMailConfig(env);
  const recipient = options?.overrideRecipient ?? config.toEmail;

  if (!config.apiKey || !config.fromEmail || !recipient) {
    console.error("Contact email configuration missing required env vars.");
    return {
      ok: false,
      status: 503,
      error: "Email delivery service is temporarily unavailable.",
    };
  }

  const client: EmailClient =
    options?.client ?? (new Resend(config.apiKey) as unknown as EmailClient);

  const emailPayload = buildContactEmailContent(input, {
    fromEmail: config.fromEmail,
    toEmail: recipient,
  });

  const idempotencyKey = buildIdempotencyKey(input);

  try {
    const { data, error } = await client.emails.send(emailPayload, {
      idempotencyKey,
    });

    if (error) {
      // Resend returns 409 when the same idempotency key is concurrently in-flight or mismatched
      if (
        error.name === "invalid_idempotency_key" ||
        error.name === "idempotent_request_mismatch"
      ) {
        return {
          ok: true,
          id: idempotencyKey,
          deduplicated: true,
        };
      }

      console.error("Resend API error:", {
        name: error.name,
        statusCode: error.statusCode,
        message: error.message,
      });

      return {
        ok: false,
        status: 503,
        error: "Email delivery failed. Please try again shortly.",
      };
    }

    return {
      ok: true,
      id: data?.id ?? idempotencyKey,
    };
  } catch (err) {
    console.error("Unexpected Resend delivery error:", err);
    return {
      ok: false,
      status: 503,
      error: "Email delivery failed. Please try again shortly.",
    };
  }
}

export function verifyConstantTimeSecret(
  provided: string | null,
  expected: string | undefined
): boolean {
  if (!provided || !expected) return false;
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipHits = new Map<string, number[]>();

export function checkRateLimit(ip: string, now: number = Date.now()): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipHits.get(ip) ?? []).filter((ts) => ts > cutoff);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    ipHits.set(ip, recent);
    return { allowed: false, retryAfterSeconds };
  }

  recent.push(now);
  ipHits.set(ip, recent);
  return { allowed: true, retryAfterSeconds: 0 };
}
