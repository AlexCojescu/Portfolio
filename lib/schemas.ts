import { z } from "zod";

// Avoid Zod v4's `new Function("")` probe so strict CSP triggers zero DevTools violations.
z.config({ jitless: true });

const name = z.string().trim().min(2).max(50).regex(/^[^\r\n\u0000-\u001f\u007f]+$/, "Enter a valid name");

export const formSchema = z.object({
  firstName: name,
  lastName: name,
  email: z.string().trim().pipe(z.email().max(254)),
  message: z.string().trim().min(2).max(5000),
});

export const contactSchema = formSchema.extend({
  website: z.string().max(200).optional(),
}).strict();
