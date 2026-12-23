import { describe, expect, it, vi } from "vitest";
import {
  buildContactEmailContent,
  buildIdempotencyKey,
  escapeHtml,
  sendContactNotification,
  type EmailClient,
} from "@/lib/contact-email";
import { GET, POST } from "@/app/api/contact/route";

describe("contact-email escaping & payload construction", () => {
  it("escapes HTML special characters to prevent injection", () => {
    const raw = `<script>alert("xss")</script> & 'single'`;
    expect(escapeHtml(raw)).toBe(
      "&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &#39;single&#39;"
    );
  });

  it("sets replyTo to the visitor email and escapes all answers in HTML", () => {
    const email = buildContactEmailContent(
      {
        firstName: "<b>Alex</b>",
        lastName: "Tester\r\nBcc: evil@example.com",
        email: "visitor@example.com",
        message: "Hello <img src=x onerror=alert(1)>\nSecond line",
      },
      {
        fromEmail: "contact@alexandrucojescu.com",
        toEmail: "alexandru@techliberate.com",
      }
    );

    expect(email.replyTo).toBe("visitor@example.com");
    expect(email.subject).not.toContain("\r");
    expect(email.subject).not.toContain("\n");
    expect(email.html).toContain("&lt;b&gt;Alex&lt;/b&gt;");
    expect(email.html).toContain("&lt;img src=x onerror=alert(1)&gt;");
    expect(email.html).toContain("<br />Second line");
    expect(email.html).not.toContain("<img");
    expect(email.text).toContain("Hello <img src=x onerror=alert(1)>");
  });

  it("includes and escapes an optional topic in subject, HTML, and text", () => {
    const email = buildContactEmailContent(
      {
        firstName: "Jane",
        lastName: "Doe",
        email: "jane@example.com",
        topic: "AI & <ML>\r\nInjected",
        message: "Let's discuss an AI project.",
      },
      {
        fromEmail: "contact@alexandrucojescu.com",
        toEmail: "alexandru@techliberate.com",
      }
    );

    expect(email.subject).toContain("[AI & <ML> Injected]");
    expect(email.subject).not.toContain("\r");
    expect(email.subject).not.toContain("\n");
    expect(email.html).toContain("AI &amp; &lt;ML&gt; Injected");
    expect(email.text).toContain("Topic: AI & <ML> Injected");
  });

  it("uses submissionId as Resend idempotency key for 24h duplicate protection", async () => {
    const sendSpy = vi.fn().mockResolvedValue({
      data: { id: "email_123" },
      error: null,
    });
    const mockClient: EmailClient = { emails: { send: sendSpy } };

    const result = await sendContactNotification(
      {
        firstName: "Jane",
        lastName: "Doe",
        email: "jane@example.com",
        message: "Interested in collaborating.",
        submissionId: "resp-abc-123456",
      },
      {
        client: mockClient,
        env: {
          NODE_ENV: "test",
          RESEND_API_KEY: "re_test_key",
          RESEND_FROM_EMAIL: "contact@alexandrucojescu.com",
          YOUR_EMAIL: "alexandru@techliberate.com",
        },
      }
    );

    expect(result).toEqual({ ok: true, id: "email_123" });
    expect(sendSpy).toHaveBeenCalledTimes(1);
    const [payload, opts] = sendSpy.mock.calls[0];
    expect(payload.replyTo).toBe("jane@example.com");
    expect(opts).toEqual({ idempotencyKey: "contact-resp-abc-123456" });
  });

  it("builds a deterministic fallback idempotency key when submissionId is absent", () => {
    const key1 = buildIdempotencyKey({
      firstName: "Jane",
      lastName: "Doe",
      email: "jane@example.com",
      message: "Hello world",
    });
    const key2 = buildIdempotencyKey({
      firstName: "Jane",
      lastName: "Doe",
      email: "jane@example.com",
      message: "Hello world",
    });
    expect(key1).toBe(key2);
    expect(key1.startsWith("contact-hash-")).toBe(true);
  });

  it("returns 503 whenever Resend returns an error or throws", async () => {
    const errorClient: EmailClient = {
      emails: {
        send: vi.fn().mockResolvedValue({
          data: null,
          error: { name: "application_error", message: "Upstream failure", statusCode: 500 },
        }),
      },
    };

    const res1 = await sendContactNotification(
      {
        firstName: "Jane",
        lastName: "Doe",
        email: "jane@example.com",
        message: "Hello there",
        submissionId: "sub-fail-001",
      },
      {
        client: errorClient,
        env: {
          NODE_ENV: "test",
          RESEND_API_KEY: "re_test_key",
          RESEND_FROM_EMAIL: "contact@alexandrucojescu.com",
          YOUR_EMAIL: "alexandru@techliberate.com",
        },
      }
    );
    expect(res1.ok).toBe(false);
    if (!res1.ok) expect(res1.status).toBe(503);

    const throwingClient: EmailClient = {
      emails: {
        send: vi.fn().mockRejectedValue(new Error("ECONNRESET")),
      },
    };
    const res2 = await sendContactNotification(
      {
        firstName: "Jane",
        lastName: "Doe",
        email: "jane@example.com",
        message: "Hello there",
        submissionId: "sub-fail-002",
      },
      {
        client: throwingClient,
        env: {
          NODE_ENV: "test",
          RESEND_API_KEY: "re_test_key",
          RESEND_FROM_EMAIL: "contact@alexandrucojescu.com",
          YOUR_EMAIL: "alexandru@techliberate.com",
        },
      }
    );
    expect(res2.ok).toBe(false);
    if (!res2.ok) expect(res2.status).toBe(503);
  });
});

describe("/api/contact route handler", () => {
  it("responds 200 to GET health check without leaking secrets", async () => {
    const res = await GET();
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.status).toBe("ok");
    expect(typeof body.configured).toBe("boolean");
    expect(JSON.stringify(body)).not.toContain("re_");
  });

  it("rejects malformed or incomplete POST payloads with 400", async () => {
    const req = new Request("https://www.alexandrucojescu.com/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "203.0.113.10",
      },
      body: JSON.stringify({ email: "not-an-email" }),
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
  });

  it("silently accepts honeypot bot payloads without triggering Resend", async () => {
    const req = new Request("https://www.alexandrucojescu.com/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "203.0.113.11",
      },
      body: JSON.stringify({
        firstName: "Spam",
        lastName: "Bot",
        email: "bot@spam.example",
        message: "Buy cheap links",
        website: "https://spam.example",
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
  });

  it("rejects invalid smoke test header with 401", async () => {
    const req = new Request("https://www.alexandrucojescu.com/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-contact-smoke-test": "wrong-secret",
      },
      body: JSON.stringify({
        firstName: "Smoke",
        lastName: "Test",
        email: "smoke@example.com",
        message: "Ping",
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(401);
  });

  it("returns 503 with Retry-After when mail config is unavailable", async () => {
    const prevKey = process.env.RESEND_API_KEY;
    delete process.env.RESEND_API_KEY;
    try {
      const req = new Request("https://www.alexandrucojescu.com/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-forwarded-for": "203.0.113.12",
        },
        body: JSON.stringify({
          firstName: "Real",
          lastName: "Visitor",
          email: "visitor@example.com",
          message: "Hello Alexandru!",
          submissionId: "test-503-retry-001",
        }),
      });
      const res = await POST(req);
      expect(res.status).toBe(503);
      expect(res.headers.get("retry-after")).toBe("300");
    } finally {
      if (prevKey !== undefined) {
        process.env.RESEND_API_KEY = prevKey;
      }
    }
  });
});
