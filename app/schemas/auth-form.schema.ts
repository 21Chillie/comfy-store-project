import z from "zod";

export const LoginFormSchema = z.object({
  email: z.email({ error: "Invalid email address" }).trim(),
  password: z
    .string()
    .min(8, { error: "Password must be at least 8 characters long" })
    .regex(/[A-Z]/, {
      error: "Password must contain at least one uppercase letter",
    })
    .regex(/[0-9]/, { error: "Password must contain at least one number" }),
});

export const RegisterFormSchema = LoginFormSchema.extend({
  fullName: z.string().min(2, "Username must be atleast 2 characters long"),
});
