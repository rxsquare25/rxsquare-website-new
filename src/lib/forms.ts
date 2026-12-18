import { z } from "zod";

export type FormEndpoint =
  | "contact"
  | "enquiry"
  | "career"
  | "newsletter"
  | "demo";

export type SubmitResult = { ok: true } | { ok: false; error: string };

/**
 * Single integration point for a real form backend.
 * Swap the body of this function with EmailJS, Formspree, a Supabase
 * insert or any API call — every form in the site routes through it.
 */
export async function submitForm(
  endpoint: FormEndpoint,
  data: Record<string, unknown>,
): Promise<SubmitResult> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 900));
    console.log(`[form:${endpoint}]`, data);
    return { ok: true };
  } catch {
    return { ok: false, error: "Something went wrong. Please try again." };
  }
}

const phone = z
  .string()
  .min(10, "Enter a valid 10-digit phone number")
  .max(15, "Enter a valid phone number")
  .regex(/^[+\d][\d\s-]{7,14}$/, "Enter a valid phone number");

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email address"),
  phone,
  subject: z.string().min(1, "Please choose a subject"),
  message: z.string().min(10, "Tell us a little more (10+ characters)"),
});
export type ContactValues = z.infer<typeof contactSchema>;

export const enquiryStep1Schema = z.object({
  serviceType: z.string().min(1, "Please pick a service"),
});
export const enquiryStep2Schema = z.object({
  requirements: z
    .string()
    .min(20, "Describe your requirements in at least 20 characters"),
  budget: z.string().min(1, "Please choose a budget range"),
  timeline: z.string().min(1, "Please choose a timeline"),
});
export const enquiryStep3Schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email address"),
  phone,
  company: z.string().optional(),
});
export type EnquiryValues = {
  serviceType: string;
  requirements: string;
  budget: string;
  timeline: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
};

export const careerSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email address"),
  phone,
  role: z.string().min(1, "Please choose a role"),
  experience: z.string().min(1, "Please select your experience"),
  resume: z
    .any()
    .refine(
      (files: FileList | undefined) => files && files.length > 0,
      "Please attach your resume",
    )
    .refine(
      (files: FileList | undefined) =>
        !files || !files[0] || files[0].size <= 5 * 1024 * 1024,
      "Resume must be under 5 MB",
    ),
  coverNote: z.string().max(2000).optional(),
});
export type CareerValues = z.infer<typeof careerSchema>;

export const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email address"),
});
export type NewsletterValues = z.infer<typeof newsletterSchema>;

export const demoSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email address"),
  phone,
  interest: z.string().min(1, "Please choose what you'd like to see"),
});
export type DemoValues = z.infer<typeof demoSchema>;
