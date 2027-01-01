import { z } from "zod";

const optionalUrl = z
  .string()
  .trim()
  .max(500)
  .refine(
    (value) =>
      value === "" ||
      value.startsWith("https://") ||
      value.startsWith("http://"),
    { message: "URL must start with https:// or http://" }
  )
  .optional()
  .default("");

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(120, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(180, "Email address is too long."),
  organisation: z
    .string()
    .trim()
    .max(160, "Organisation name is too long.")
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please write a message of at least 10 characters.")
    .max(3000, "Message must be 3,000 characters or fewer."),
  // Honeypot field: real users leave this empty.
  website: z.string().max(200).optional().default(""),
});

export const loginSchema = z.object({
  password: z.string().min(1, "Password is required.").max(200),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2, "Title is required.").max(200),
  role: z.string().trim().max(120).optional().default(""),
  timeframe: z.string().trim().max(120).optional().default(""),
  association: z.string().trim().max(180).optional().default(""),
  summary: z.string().trim().min(10, "Summary is required.").max(2000),
  link: optionalUrl,
  sortOrder: z.coerce.number().int().min(0).max(9999).optional().default(0),
});

export const certificationSchema = z.object({
  title: z.string().trim().min(2, "Title is required.").max(220),
  issuer: z.string().trim().max(180).optional().default(""),
  dateLabel: z.string().trim().max(80).optional().default(""),
  credentialId: z.string().trim().max(120).optional().default(""),
  credentialUrl: optionalUrl,
  description: z.string().trim().max(1500).optional().default(""),
  sortOrder: z.coerce.number().int().min(0).max(9999).optional().default(0),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export type CertificationInput = z.infer<typeof certificationSchema>;
