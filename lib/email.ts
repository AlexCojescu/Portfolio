"use server";

import { contactRequestSchema, ContactRequestPayload } from "@/lib/schemas";
import { sendContactNotification } from "@/lib/contact-email";

export const send = async (emailFormData: ContactRequestPayload) => {
  const parsed = contactRequestSchema.safeParse(emailFormData);
  if (!parsed.success) {
    throw new Error("Please check your form entries and try again.");
  }

  // Silently accept honeypot bot submissions
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return { id: "accepted" };
  }

  const result = await sendContactNotification(parsed.data);
  if (!result.ok) {
    throw new Error(result.error);
  }

  return { id: result.id };
};
