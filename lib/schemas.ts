import z from "zod";

export const signUpSchema = z
  .object({
    name: z.string().min(2, "Minimum required length of name is 2"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password should be minimum 8 char long"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export const ResetPasswordSchema = z
  .object({
    password: z.string().min(8, "Password should be minimum 8 char long"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export type SignUpFormData = z.infer<typeof signUpSchema>;
export type ResetPasswordFormData = z.infer<typeof ResetPasswordSchema>;
