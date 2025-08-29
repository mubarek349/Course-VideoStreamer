import { z } from "zod";

export const loginSchema = z.object({
  phone: z.string().min(9, "phone number is too short"),
  password: z.string().min(8),
});
export type LoginType = z.infer<typeof loginSchema>;

export const signupSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters long"),
  phone: z.string().min(9, "Phone number is too short"),
  password: z.string().min(8, "Password must be at least 8 characters long"),
});
export type SignupType = z.infer<typeof signupSchema>;
