import { z } from "zod";

export const mfaVerifySchema = z.object({
  body: z.object({
    code: z.string().length(6, "MFA code must be 6 digits"),
  }),
});

export const mfaDisableSchema = z.object({
  body: z.object({
    password: z.string().min(1, "Password is required"),
    code: z.string().length(6, "MFA code must be 6 digits").optional(),
  }),
});

export const mfaRegenerateSchema = z.object({
  body: z.object({
    password: z.string().min(1, "Password is required"),
    code: z.string().length(6, "MFA code must be 6 digits").optional(),
  }),
});

export const mfaChallengeSchema = z.object({
  body: z.object({
    challengeToken: z.string().min(1, "Challenge token is required"),
    code: z.string().length(6, "MFA code must be 6 digits"),
  }),
});