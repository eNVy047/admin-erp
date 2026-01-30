import { z } from "zod";

export const verificationSchema = z.object({
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    emailOtp: z.string().min(6, "OTP must be 6 digits"),
    phoneOtp: z.string().min(6, "OTP must be 6 digits"),
});

export const registrationSchema = z.object({
    schoolRegCert: z.any().optional(), // File object
    schoolRegNumber: z.string().min(1, "Registration number is required"),
    schoolRegDate: z.coerce.date({ required_error: "Registration date is required" }),

    affiliationCert: z.any().optional(), // File object
    affiliationBoard: z.string().min(1, "Board/University name is required"),
    affiliationNumber: z.string().min(1, "Affiliation number is required"),

    trustRegCert: z.any().optional(), // File object
    trustRegNumber: z.string().min(1, "Trust registration number is required"),
});

export const financialSchema = z.object({
    panNumber: z.string().regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "Invalid PAN format").min(1, "PAN is required"),
    gstNumber: z.string().optional(), // Optional

    accountName: z.string().min(1, "Account holder name is required"),
    accountNumber: z.string().min(5, "Account number is required"),
    bankName: z.string().min(1, "Bank name is required"),
    ifscCode: z.string().min(1, "IFSC/Sort Code is required"),
    branchName: z.string().min(1, "Branch name is required"),
});

// Combined schema for final review/submit if needed, or just types
export const setupFormSchema = verificationSchema.merge(registrationSchema).merge(financialSchema);

export type VerificationFormData = z.infer<typeof verificationSchema>;
export type RegistrationFormData = z.infer<typeof registrationSchema>;
export type FinancialFormData = z.infer<typeof financialSchema>;
export type SetupFormData = z.infer<typeof setupFormSchema>;
