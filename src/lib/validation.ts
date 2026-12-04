import { z } from "zod";

export const emailSchema = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email"));

export const phoneSchema = z
  .string()
  .trim()
  .regex(/^(\+91[\s-]?)?[6-9]\d{9}$/, "Enter a valid Indian mobile number");

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  email: emailSchema,
  phone: phoneSchema,
  city: z.string().trim().max(60).optional().or(z.literal("")),
  track: z.enum(["BUILDER", "MARKETER"]).optional(),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
  source: z.string().trim().max(120).optional(),
});

export const registerSchema = z
  .object({
    name: z.string().trim().min(2).max(80),
    email: emailSchema,
    phone: phoneSchema,
    city: z.string().trim().max(60).optional().or(z.literal("")),
    password: z.string().min(8, "At least 8 characters").max(100),
    confirm: z.string(),
  })
  .refine((v) => v.password === v.confirm, { path: ["confirm"], message: "Passwords do not match" });

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Enter your password"),
});

export const applicationSchema = z.object({
  fullName: z.string().trim().min(2).max(80),
  email: emailSchema,
  phone: phoneSchema,
  city: z.string().trim().min(2).max(60),
  track: z.enum(["BUILDER", "MARKETER"]),
  mode: z.enum(["OFFLINE", "ONLINE", "HYBRID"]),
  batchId: z.string().trim().optional().or(z.literal("")),
  refCode: z.string().trim().max(40).optional().or(z.literal("")),
  notes: z.string().trim().max(800).optional().or(z.literal("")),
});

export const proofSchema = z.object({
  reference: z.string().trim().min(6).max(40),
  utr: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9]{8,22}$/, "UTR is usually 12 digits or 8-22 letters/numbers"),
});

export const lessonSchema = z.object({
  id: z.string().optional(),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/, "Lowercase letters, numbers and dashes only"),
  orderIndex: z.coerce.number().int().min(1).max(100),
  minutes: z.coerce.number().int().min(1).max(300),
  title: z.string().trim().min(3).max(160),
  objective: z.string().trim().min(3).max(500),
  bodyMarkdown: z.string().min(20),
  homeworkMarkdown: z.string().optional().or(z.literal("")),
  isPublished: z.coerce.boolean().optional(),
});

export const batchSchema = z.object({
  id: z.string().optional(),
  code: z.string().trim().min(2).max(30).regex(/^[A-Za-z0-9-]+$/),
  name: z.string().trim().min(2).max(120),
  mode: z.enum(["OFFLINE", "ONLINE", "HYBRID"]),
  startDate: z.string().min(4),
  endDate: z.string().optional().or(z.literal("")),
  capacity: z.coerce.number().int().min(1).max(500),
  status: z.enum(["PLANNED", "OPEN", "FULL", "RUNNING", "COMPLETED", "CANCELLED"]),
  location: z.string().trim().max(200).optional().or(z.literal("")),
  language: z.enum(["en", "kn"]),
});

export const staffSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: emailSchema,
  phone: phoneSchema.optional().or(z.literal("")),
  role: z.enum(["OWNER", "COUNSELLOR", "TRAINER", "FINANCE"]),
  password: z.string().min(8).max(100),
});

export const settingsSchema = z.object({
  upiId: z.string().trim().min(3).max(120),
  payeeName: z.string().trim().min(2).max(120),
  supportPhone: z.string().trim().min(6).max(30),
  whatsappUrl: z.string().trim().url(),
  gstin: z.string().trim().max(20),
  legalName: z.string().trim().min(2).max(160),
  address: z.string().trim().min(5).max(300),
  gstRate: z.coerce.number().min(0).max(28),
  price: z.coerce.number().min(0).max(1_000_000),
  bankAccountName: z.string().trim().min(2).max(120),
  bankName: z.string().trim().min(2).max(120),
  bankBranch: z.string().trim().max(200),
  bankAccountNumber: z.string().trim().min(6).max(30),
  bankIfsc: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Enter a valid IFSC code"),
});

export function firstError(error: z.ZodError) {
  return error.issues[0]?.message ?? "Please check the form";
}
