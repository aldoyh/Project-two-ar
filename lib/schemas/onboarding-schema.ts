import * as z from "zod";

// --- Sub-Schemas ---

export const step1Schema = z.object({
  fullName: z
    .string()
    .min(1, "الاسم الكامل مطلوب") // Ensures it's not empty
    .min(2, "يجب أن يتكون الاسم الكامل من حرفين على الأقل")
    .max(100, "لا يمكن أن يتجاوز الاسم الكامل 100 حرف"),

  creatorHandle: z
    .string()
    .min(1, "اسم المستخدم للمبدع مطلوب")
    .min(3, "يجب أن يتكون اسم المستخدم من 3 أحرف على الأقل")
    .max(30, "لا يمكن أن يتجاوز اسم المستخدم 30 حرفاً")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "يمكن أن يحتوي اسم المستخدم على أحرف وأرقام وشرطات سفلية فقط"
    )
    .toLowerCase(),

  bio: z
    .string()
    .min(1, "السيرة الذاتية مطلوبة")
    .min(50, "يجب أن تتكون السيرة الذاتية من 50 حرفاً على الأقل لتوفير سياق كافٍ")
    .max(500, "لا يمكن أن تتجاوز السيرة الذاتية 500 حرف"),

  category: z.enum([
    "artist",
    "musician",
    "writer",
    "developer",
    "influencer",
    "entrepreneur",
    "other",
  ]), // Removed the config object to fix the overload error

  wallet: z
    .string()
    .min(1, "عنوان محفظة سولانا مطلوب")
    .min(32, "عنوان المحفظة قصير جداً (32 حرفاً على الأقل)")
    .max(44, "عنوان المحفظة طويل جداً (44 حرفاً كحد أقصى)")
    .regex(/^[A-HJ-NP-Za-km-z1-9]+$/, "صيغة عنوان محفظة سولانا غير صالحة"),

  phoneNumber: z.string().optional(),
});

export const step2Schema = z.object({
  tokenName: z
    .string()
    .min(1, "اسم الرمز مطلوب")
    .min(2, "يجب أن يتكون اسم الرمز من حرفين على الأقل")
    .max(50, "لا يمكن أن يتجاوز اسم الرمز 50 حرفاً"),

  tokenSymbol: z
    .string()
    .min(1, "رمز العملة مطلوب")
    .min(2, "يجب أن يتكون الرمز من حرفين على الأقل")
    .max(10, "لا يمكن أن يتجاوز الرمز 10 حروف")
    .regex(/^[A-Z0-9]+$/, "يجب أن يتكون الرمز من أحرف إنجليزية كبيرة وأرقام فقط (A-Z, 0-9)")
    .toUpperCase(),

  tokenPitch: z
    .string()
    .min(1, "عرض الرمز التعريفي مطلوب")
    .min(100, "يجب أن يتكون العرض من 100 حرف على الأقل. احكِ قصة مقنعة!")
    .max(1000, "لا يمكن أن يتجاوز العرض 1000 حرف"),

  fundingGoal: z
    .string()
    .optional()
    .refine(
      (val) => !val || (!isNaN(Number(val)) && Number(val) > 0),
      "يجب أن يكون هدف التمويل رقماً موجباً صالحاً"
    ),

  icoSupply: z
    .string()
    .optional()
    .refine(
      (val) => !val || /^\d+$/.test(val),
      "يجب أن يكون المعروض عدداً صحيحاً موجباً (بدون كسور)"
    ),
});

export const step3Schema = z.object({
  socials: z
    .array(
      z.object({
        platform: z.enum([
          "twitter",
          "instagram",
          "youtube",
          "tiktok",
          "linkedin",
          "facebook",
          "other",
        ]),
        handle: z
          .string()
          .min(1, "اسم المستخدم على المنصة مطلوب")
          .max(100, "اسم المستخدم طويل جداً"),
        url: z
          .string()
          .min(1, "الرابط مطلوب")
          .url("يرجى إدخال رابط صحيح (مثال: https://twitter.com/user)")
          .max(500, "الرابط طويل جداً"),
      })
    )
    .min(1, "يرجى ربط حساب تواصل اجتماعي واحد على الأقل"),
});

export const step4Schema = z.object({
  documents: z
    .array(
      z.object({
        type: z.enum([
          "identity",
          "proof_of_address",
          "business_license",
          "tax_document",
          "other",
        ]),
        fileUrl: z
          .string()
          .min(1, "رابط الملف مطلوب")
          .url("تم إنشاء رابط ملف غير صالح"),
        notes: z
          .string()
          .max(500, "لا يمكن أن تتجاوز الملاحظات 500 حرف")
          .optional(),
      })
    )
    .min(1, "يرجى رفع مستند تحقق واحد على الأقل"),
});

export const step5Schema = z.object({
  // Logic: Must be boolean AND must be true
  contentOwnershipDeclared: z.boolean().refine((val) => val === true, {
    message: "يجب أن تُقرّ بملكية المحتوى وتوافق على الشروط للمتابعة",
  }),
});

// --- Combined Schema ---
export const onboardingSchema = step1Schema
  .merge(step2Schema)
  .merge(step3Schema)
  .merge(step4Schema)
  .merge(step5Schema);

export type OnboardingFormData = z.infer<typeof onboardingSchema>;
