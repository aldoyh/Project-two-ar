"use client";

import React, { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "motion/react";
import {
  User,
  Coins,
  Share2,
  FileText,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { toast } from "sonner"; // Assuming you have sonner installed

// Imports from our refactored structure
import { OnboardingSidebar } from "@/components/onboarding/sidebar";
import { StepCreatorDetails } from "@/components/onboarding/steps/creator-details";
import { StepSocials } from "@/components/onboarding/steps/socials";
import {
  onboardingSchema,
  OnboardingFormData,
  step1Schema,
  step2Schema,
  step3Schema,
  step4Schema,
} from "@/lib/schemas/onboarding-schema";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Controller } from "react-hook-form";
import { CustomFormField } from "@/components/ui/custom-form-field";
import DocumentsStep from "@/components/onboarding/steps/documents";
import StepReview from "@/components/onboarding/steps/review";

// Configuration for steps
const STEPS = [
  {
    id: 1,
    title: "هوية المبدع",
    description:
      "أخبرنا من أنت، وماذا تُنتج، ولماذا ينبغي للناس أن يهتموا بك.",
    longDescription:
      "شارك معلوماتك الأساسية واسم المستخدم والسيرة الذاتية والفئة. يساعدنا ذلك على التحقق من أنك مبدع حقيقي، ويرسي الأساس لإطلاق رمزك.",
    icon: User,
    schema: step1Schema,
  },
  {
    id: 2,
    title: "مخطط الرمز",
    description: "حدّد هدف رمزك وقصته وطابعه الاقتصادي.",
    longDescription:
      "حدّد اسم رمزك ورمزه وعرضه التعريفي وهدف التمويل والمعروض لاكتتابك. هنا تضع السرد الذي يقف خلف رمز المبدع، ولماذا يجب على المعجبين دعمك.",
    icon: Coins,
    schema: step2Schema,
  },
  {
    id: 3,
    title: "الدليل الاجتماعي",
    description: "اربط جمهورك الحقيقي، وأرنا حضورك.",
    longDescription:
      "اربط منصاتك الاجتماعية لنتمكن من التحقق من حضورك كمبدع. يساعد ذلك المعجبين على الثقة برمزك، ويضمن وصول اكتتابك إلى الجمهور المناسب.",
    icon: Share2,
    schema: step3Schema,
  },
  {
    id: 4,
    title: "التحقق من الهوية",
    description: "ارفع المستندات وأثبت أنك المبدع الحقيقي.",
    longDescription:
      "قدّم مستندات الهوية وأي إثباتات ضرورية للمبدع أو النشاط التجاري. يحافظ ذلك على أمان المنصة ومصداقيتها، ويمنع الانتحال أو إطلاق مبدعين وهميين.",
    icon: FileText,
    schema: step4Schema,
  },
  {
    id: 5,
    title: "المراجعة النهائية",
    description: "راجع كل شيء قبل النشر.",
    longDescription:
      "أكّد جميع تفاصيلك ووافق على معلوماتك وتحقق من ملكية المحتوى. وعندما تكون جاهزاً، تنتقل إعدادات اكتتابك إلى مرحلة الموافقة.",
    icon: CheckCircle2,
    schema: null,
  },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 1. Initialize Form with Combined Schema
  const methods = useForm<OnboardingFormData>({
    resolver: zodResolver(onboardingSchema),
    mode: "onChange",
    defaultValues: {
      category: "artist",
      socials: [{ platform: "twitter", handle: "", url: "" }],
      documents: [],
      contentOwnershipDeclared: undefined,
    },
  });

  const {
    trigger,
    handleSubmit,
    control,
    formState: { errors },
  } = methods;

  // 2. Navigation Logic
  const nextStep = async () => {
    const stepConfig = STEPS[currentStep - 1];

    // Only validate fields relevant to the current step
    // If schema is null (last step), we skip specific validation here
    let valid = true;
    if (stepConfig.schema) {
      const keys = stepConfig.schema.keyof().options; // Get keys from Zod schema
      valid = await trigger(keys as any);
    }

    if (valid) setCurrentStep((prev) => Math.min(prev + 1, STEPS.length));
  };

  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  // 3. Submission Logic
  const onSubmit = async (data: OnboardingFormData) => {
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 2000)); // Mock API
    console.log("Submitted:", data);
    toast.success("Application Submitted successfully!");
    setIsSubmitting(false);
  };

  return (
    // Wrap everything in FormProvider so children can use useFormContext
    <FormProvider {...methods}>
      <div className="flex h-screen w-full font-sans text-slate-900 p-10 bg-[#f9efe3] overflow-hidden">
        <img
          className="masked-img absolute top-0 start-0"
          src="/images/hero/hero-image.jpg"
          alt="الخلفية"
        />
        <OnboardingSidebar steps={STEPS} currentStep={currentStep} />

        <main className="flex-1 flex flex-col relative overflow-y-auto">
          <div className="max-w-2xl mx-auto w-full p-6 lg:p-12 lg:pt-24 flex flex-col flex-1">
            {/* Header */}
            <div className="mb-8">
              <span className="text-[#f1a13e] font-bold text-xs uppercase tracking-wide">
                الخطوة {currentStep} من {STEPS.length}
              </span>
              <h2 className="text-4xl font-bold my-2">
                {STEPS[currentStep - 1].title}
              </h2>
              <p className="text-zinc-600 text-md mb-10">
                {STEPS[currentStep - 1].longDescription}
              </p>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6 flex-1 flex flex-col"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex-1"
                >
                  {/* Step Switcher */}
                  {currentStep === 1 && <StepCreatorDetails />}

                  {currentStep === 2 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <CustomFormField
                        control={control}
                        name="tokenName"
                        label="اسم الرمز"
                      />
                      <CustomFormField
                        control={control}
                        name="tokenSymbol"
                        label="الرمز"
                        className="uppercase"
                      />
                      <CustomFormField
                        control={control}
                        name="tokenPitch"
                        label="العرض التعريفي"
                        fieldType="textarea"
                        className="col-span-2"
                      />
                      <CustomFormField
                        control={control}
                        name="fundingGoal"
                        label="هدف التمويل ($)"
                        type="number"
                      />
                      <CustomFormField
                        control={control}
                        name="icoSupply"
                        label="المعروض الأولي"
                        type="number"
                      />
                    </div>
                  )}

                  {currentStep === 3 && <StepSocials />}

                  {currentStep === 4 && <DocumentsStep />}

                  {currentStep === 5 && (
                    <div className="space-y-8">
                      {/* 1. The Overview Component */}
                      <StepReview />

                      {/* 2. The Final Declaration Checkbox */}
                      <div className="flex items-start space-x-3 p-4 border rounded-lg bg-[#fbdeb8]">
                        <Controller
                          control={control}
                          name="contentOwnershipDeclared"
                          render={({ field }) => (
                            <Checkbox
                              id="terms"
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              className="bg-white/50 border-zinc-400 data-[state=checked]:bg-zinc-900 data-[state=checked]:text-white"
                            />
                          )}
                        />
                        <div className="grid gap-1.5 leading-none">
                          <label
                            htmlFor="terms"
                            className="text-sm font-bold text-zinc-900 leading-none cursor-pointer"
                          >
                            إقرار بالملكية
                          </label>
                          <p className="text-sm text-zinc-700">
                            أُقرّ بأنني أملك المحتوى المرتبط بهذا
                            الملف، وأوافق على شروط الخدمة.
                          </p>
                        </div>
                      </div>

                      {/* Error Message for Checkbox */}
                      {errors.contentOwnershipDeclared && (
                        <p className="text-red-500 text-sm text-center font-medium bg-red-50 p-2 rounded-md border border-red-100">
                          {errors.contentOwnershipDeclared.message}
                        </p>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Navigation Footer */}
              <div className="pt-8 flex justify-between items-center mt-auto">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={prevStep}
                  disabled={currentStep === 1 || isSubmitting}
                  className={
                    currentStep === 1
                      ? "invisible"
                      : "cursor-pointer border-2 border-zinc-200 rounded-md px-7 py-5 font-bold text-zinc-900 flex gap-2 items-center hover:bg-zinc-50 transition-colors bg-white"
                  }
                >
                  رجوع
                </Button>

                {currentStep < STEPS.length ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    className="cursor-pointer px-5 py-2 md:px-7 md:py-5 bg-[#fcb65a] rounded-md font-semibold text-zinc-900 border-2 border-[#fcb65a] hover:bg-transparent hover:border-zinc-300 transition-all text-sm md:text-base"
                  >
                    متابعة
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="cursor-pointer min-w-[140px] px-5 py-2 md:px-7 md:py-5 bg-[#fcb65a] rounded-md font-semibold text-zinc-900 border-2 border-[#fcb65a] hover:bg-transparent hover:border-zinc-300 transition-all text-sm md:text-base"
                  >
                    {isSubmitting ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      "إرسال الطلب"
                    )}
                  </Button>
                )}
              </div>
            </form>
          </div>
        </main>
      </div>
    </FormProvider>
  );
}
