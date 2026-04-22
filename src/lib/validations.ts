import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  projectType: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().optional(),
  turnstileToken: z.string().min(1, "Please complete the security check"),
});

export type LeadFormData = z.infer<typeof leadSchema>;
