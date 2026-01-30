import { z } from "zod";

// Common validation patterns
const phoneRegex = /^\+233\s?\d{2}\s?\d{3}\s?\d{4}$/;

// Password validation: at least 8 characters, 1 uppercase, 1 lowercase, 1 number
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

// Login Schema
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// Forgot Password Schema
export const forgotPasswordSchema = z
  .object({
    email: z.string().email("Please enter a valid email address").optional().or(z.literal("")),
    phone: z
      .string()
      .regex(phoneRegex, "Please enter a valid phone number (e.g., +233 55 123 4567)")
      .optional()
      .or(z.literal("")),
  })
  .refine((data) => (data.email && data.email.trim() !== "") || (data.phone && data.phone.trim() !== ""), {
    message: "Either email or phone number is required",
    path: ["email"],
  });

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

// Individual Onboarding - Step 1 Schema
export const individualStep1Schema = z.object({
  fullName: z
    .string()
    .min(1, "Full name is required")
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name must be less than 100 characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(phoneRegex, "Please enter a valid phone number (e.g., +233 55 123 4567)"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters")
    .regex(
      passwordRegex,
      "Password must contain at least 8 characters, including one uppercase letter, one lowercase letter, and one number"
    ),
  confirmPassword: z
    .string()
    .min(1, "Please confirm your password"),
  document: z
    .any()
    .refine((file) => file instanceof File, {
      message: "Please upload a document",
    })
    .refine((file) => file instanceof File && file.size <= 5 * 1024 * 1024, {
      message: "File size must be less than 5MB",
    })
    .refine(
      (file) =>
        file instanceof File &&
        ["application/pdf", "image/jpeg", "image/jpg", "image/png"].includes(file.type),
      {
        message: "File must be PDF, JPG, or PNG",
      }
    ),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export type IndividualStep1FormData = z.infer<typeof individualStep1Schema>;

// Individual Onboarding - Step 2 Schema
export const individualStep2Schema = z.object({
  businessName: z
    .string()
    .min(1, "Business name is required")
    .min(2, "Business name must be at least 2 characters")
    .max(100, "Business name must be less than 100 characters"),
  businessDescription: z
    .string()
    .min(1, "Business description is required")
    .min(20, "Business description must be at least 20 characters")
    .max(1000, "Business description must be less than 1000 characters"),
  category: z
    .string()
    .min(1, "Please select a category"),
});

export type IndividualStep2FormData = z.infer<typeof individualStep2Schema>;

// Company Onboarding - Step 1 Schema
export const companyStep1Schema = z.object({
  companyName: z
    .string()
    .min(1, "Company name is required")
    .min(2, "Company name must be at least 2 characters")
    .max(100, "Company name must be less than 100 characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(phoneRegex, "Please enter a valid phone number (e.g., +233 55 123 4567)"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters")
    .regex(
      passwordRegex,
      "Password must contain at least 8 characters, including one uppercase letter, one lowercase letter, and one number"
    ),
  confirmPassword: z
    .string()
    .min(1, "Please confirm your password"),
  document: z
    .any()
    .refine((file) => file instanceof File, {
      message: "Please upload a document",
    })
    .refine((file) => file instanceof File && file.size <= 5 * 1024 * 1024, {
      message: "File size must be less than 5MB",
    })
    .refine(
      (file) =>
        file instanceof File &&
        ["application/pdf", "image/jpeg", "image/jpg", "image/png"].includes(file.type),
      {
        message: "File must be PDF, JPG, or PNG",
      }
    ),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export type CompanyStep1FormData = z.infer<typeof companyStep1Schema>;

// Company Onboarding - Step 2 Schema
export const companyStep2Schema = z.object({
  businessDescription: z
    .string()
    .min(1, "Business description is required")
    .min(20, "Business description must be at least 20 characters")
    .max(1000, "Business description must be less than 1000 characters"),
  category: z
    .string()
    .min(1, "Please select a category"),
});

export type CompanyStep2FormData = z.infer<typeof companyStep2Schema>;



