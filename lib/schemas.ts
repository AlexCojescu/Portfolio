import { z } from "zod";

// Disable Zod v4 `new Function` JIT probe so strict CSP (without 'unsafe-eval') emits zero violations.
z.config({ jitless: true });

export const CONTACT_TOPICS = [
  "AI & ML",
  "Full-Stack",
  "Consulting",
  "Opportunity",
  "General",
] as const;

export const formSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "First name must be at least 2 characters.")
    .max(50, "First name must be 50 characters or fewer."),
  lastName: z
    .string()
    .trim()
    .min(2, "Last name must be at least 2 characters.")
    .max(50, "Last name must be 50 characters or fewer."),
  email: z.email("Please enter a valid email address.").max(254),
  topic: z.string().trim().max(60).optional(),
  message: z
    .string()
    .trim()
    .min(2, "Message must be at least 2 characters.")
    .max(5000, "Message must be 5,000 characters or fewer."),
});

export const contactRequestSchema = formSchema.extend({
  submissionId: z
    .string()
    .trim()
    .min(8)
    .max(128)
    .regex(/^[a-zA-Z0-9_-]+$/, "Invalid submission identifier")
    .optional(),
  // Honeypot field: real humans leave this blank
  website: z.string().max(200).optional(),
});

export type ContactFormValues = z.infer<typeof formSchema>;
export type ContactRequestPayload = z.infer<typeof contactRequestSchema>;
