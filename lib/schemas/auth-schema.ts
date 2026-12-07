import * as z from "zod";

// Password regex rules
const passwordRules = z
  .string()
  .min(8, "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.")
  .max(32, "يجب ألا تتجاوز كلمة المرور 32 حرفاً.")
  .regex(/^[a-zA-Z]/, "يجب أن تبدأ كلمة المرور بحرف.")
  .regex(/[A-Z]/, "يجب أن تحتوي كلمة المرور على حرف كبير واحد على الأقل.")
  .regex(/[a-z]/, "يجب أن تحتوي كلمة المرور على حرف صغير واحد على الأقل.")
  .regex(/[0-9]/, "يجب أن تحتوي كلمة المرور على رقم واحد على الأقل.")
  .regex(
    /[^a-zA-Z0-9]/,
    "يجب أن تحتوي كلمة المرور على رمز خاص واحد على الأقل."
  );

export const loginSchema = z.object({
  email: z.email("أدخل بريداً إلكترونياً صحيحاً."),
  password: z.string().min(1, "كلمة المرور مطلوبة."), // Simple check for login
});

export const signupSchema = z
  .object({
    name: z.string().min(2, "يجب أن يتكون الاسم من حرفين على الأقل."),
    email: z.email("أدخل بريداً إلكترونياً صحيحاً."),
    password: passwordRules,
    confirmPassword: z.string().min(1, "يرجى تأكيد كلمة المرور."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "كلمتا المرور غير متطابقتين.",
    path: ["confirmPassword"],
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type SignupFormValues = z.infer<typeof signupSchema>;
