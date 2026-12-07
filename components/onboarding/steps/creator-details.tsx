import { useFormContext } from "react-hook-form";
import { OnboardingFormData } from "@/lib/schemas/onboarding-schema";
import { CustomFormField } from "@/components/ui/custom-form-field";

const CATEGORIES = [
  { label: "فنان", value: "artist" },
  { label: "موسيقي", value: "musician" },
  { label: "مطوّر", value: "developer" },
  { label: "رائد أعمال", value: "entrepreneur" },
  // ...others
];

export const StepCreatorDetails = () => {
  const { control } = useFormContext<OnboardingFormData>();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <CustomFormField
          control={control}
          name="fullName"
          label="الاسم الكامل"
          placeholder="مثال: جين دو"
        />
        <CustomFormField
          control={control}
          name="creatorHandle"
          label="اسم المستخدم"
          placeholder="janedoe"
        />
      </div>

      <CustomFormField
        control={control}
        name="category"
        label="الفئة"
        fieldType="select"
        options={CATEGORIES}
        placeholder="اختر فئة"
      />

      <CustomFormField
        control={control}
        name="bio"
        label="السيرة الذاتية"
        fieldType="textarea"
        placeholder="احكِ قصتك..."
        description="50 حرفاً على الأقل"
      />

      <CustomFormField
        control={control}
        name="wallet"
        label="محفظة سولانا"
        placeholder="المفتاح العام بصيغة Base58..."
        className="font-mono"
      />
    </div>
  );
};
