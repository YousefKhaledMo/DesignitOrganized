import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  businessName: z.string().optional(),
  serviceNeeded: z.enum(["Branding", "Templates", "Both", "Not sure yet"]),
  projectDetails: z
    .string()
    .min(10, "Please tell us a bit more about your project"),
  budgetRange: z.enum([
    "Under $500",
    "$500-$1,500",
    "$1,500-$3,000",
    "$3,000+",
    "Not sure",
  ]),
});

export type InquiryFormData = z.infer<typeof inquirySchema>;
