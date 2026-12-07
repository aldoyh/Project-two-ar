"use client";

import { useState } from "react";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import { motion, AnimatePresence } from "motion/react";

const FAQ_ITEMS = [
  {
    id: "01",
    question: "كيف يكسب المبدعون المال على Project-1؟",
    answer:
      "يجمع المبدعون رأس مال مسبقاً بإطلاق رموز بلوكتشين مدعومة بالعوائد، عبر عملية طرح أولي للعوائد (IRO) منظمة. يُصرف جزء من العائدات للمبدع، بينما يُخصَّص الباقي لتوفير السيولة على السلسلة. ومع الوقت، قد يستفيد المبدعون من المشاركة المستمرة المرتبطة بالنشاط حول رمزهم، كل ذلك دون إعلانات أو اعتماد على الرعايات أو التنازل عن الملكية.",
  },
  {
    id: "02",
    question: "هل أحتاج إلى معرفة مالية أو بالعملات الرقمية للمشاركة؟",
    answer:
      "لا على الإطلاق. تتولى Project-1 معظم التعقيدات. تُدار الأسعار والسيولة تلقائياً عبر العقود الذكية، فلا تحتاج إلى فهم آليات التداول أو الحسابات المالية. ما عليك سوى اختيار المبدعين الذين تؤمن بهم والتفاعل عبر واجهة بسيطة ترشدك خطوة بخطوة.",
  },
  {
    id: "03",
    question: "كيف تعمل عمليات الشراء والبيع؟",
    answer:
      "في المرحلة المبكرة، تستخدم الرموز منحنى ربط آلياً يوفّر سيولة على السلسلة، أي أن العمليات تتم فوراً دون انتظار طرف مقابل. وبمجرد أن يبلغ الرمز حدود النضج المحددة مسبقاً، ينتقل إلى سوق قائم على دفتر الأوامر تُكتشف فيه الأسعار عبر المشاركة المفتوحة.",
  },
  {
    id: "04",
    question: "ماذا يحدث عندما يزداد انتشار المبدع؟",
    answer:
      "مع نمو منظومة المبدع، قد يرتفع الطلب على رمزه. وفي مرحلة منحنى الربط ينعكس هذا الطلب خوارزمياً على السعر. وبعد الانتقال إلى سوق دفتر الأوامر، يتحدد السعر عبر المشاركة المفتوحة. وبذلك يعكس النظام زخم المبدع بطريقة شفافة قائمة على السوق.",
  },
  {
    id: "05",
    question: "ما مدى أمان المنصة وشفافيتها؟",
    answer:
      "تُدار جميع عمليات الإصدار ومنطق التسعير وتدفقات الرموز عبر عقود ذكية خضعت للتدقيق. تُحفظ الأموال على السلسلة، ويمكن التحقق من العمليات الأساسية في الوقت الفعلي. صُمم النظام ليقلّل التدخل اليدوي، ويوفّر سلوكاً واضحاً قائماً على قواعد ثابتة للمبدعين والمشاركين على حد سواء.",
  },
  {
    id: "06",
    question: "هل يستطيع أي مبدع إطلاق رمز؟",
    answer:
      "يمر المبدعون بعملية تحقق وتأهيل قبل الإطلاق. يساعد ذلك على الحفاظ على الجودة والحد من إساءة الاستخدام، ويضمن أن الرموز المدعومة بالعوائد لا يصدرها إلا مبدعون نشطون وموثوقون. وبعد الموافقة، يمكن للمبدع الإطلاق عبر عملية موحدة ومنظمة.",
  },
];

const FAQ = () => {
  const [open, setOpen] = useState(0);

  return (
    <section className="w-full h-fit px-6 lg:px-8 xl:px-10 2xl:px-20 my-16 sm:my-20 lg:my-24 xl:my-32 2xl:my-40 overflow-x-hidden">
      {/* Top Row */}
      <div className="flex flex-col lg:flex-row justify-between w-full gap-8 lg:gap-12">
        <h3 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-medium text-zinc-900 leading-tight">
          لديك أسئلة؟
          <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>لدينا الإجابات.
        </h3>

        <div className="flex flex-col gap-6 sm:gap-8 lg:gap-10 max-w-full lg:max-w-md text-start lg:text-end">
          <p className="text-base sm:text-lg lg:text-xl text-zinc-600 leading-relaxed">
            إليك كل ما تحتاج إلى معرفته قبل البدء.
          </p>

          <Link
            href="/contact"
            className="text-[#FF2F00] text-base sm:text-lg font-semibold flex gap-3 items-center justify-start lg:justify-end w-fit"
          >
            <span>تواصل معنا</span>
            <FaArrowRight className="h-4 w-4 sm:h-5 sm:w-5 -rotate-45 shrink-0" />
          </Link>
        </div>
      </div>

      {/* FAQ List */}
      <div className="mt-12 sm:mt-16 lg:mt-20 space-y-3 sm:space-y-4 lg:space-y-5 w-full">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = open === index;

          return (
            <div
              key={index}
              className="border border-orange-300 rounded-lg sm:rounded-xl lg:rounded-2xl p-4 sm:p-5 lg:p-6 transition-all bg-white shadow-sm hover:shadow-md"
            >
              {/* Question Button */}
              <button
                className="w-full flex items-center justify-between cursor-pointer text-start"
                onClick={() => setOpen(isOpen ? -1 : index)}
              >
                <div className="flex items-center gap-3 sm:gap-4 lg:gap-5 flex-1 min-w-0">
                  {/* Number Badge */}
                  <span className="h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 flex items-center justify-center bg-orange-100 text-orange-600 rounded-full font-medium text-xs sm:text-sm shrink-0">
                    {item.id}
                  </span>

                  <span className="text-base sm:text-lg lg:text-xl font-medium text-zinc-900 leading-tight pe-2">
                    {item.question}
                  </span>
                </div>

                {/* Plus / Minus Icon with animation */}
                <motion.span
                  key={isOpen ? "minus" : "plus"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="text-[#FF2F00] text-xl sm:text-2xl lg:text-3xl leading-none select-none shrink-0 ms-2"
                >
                  {isOpen ? "−" : "+"}
                </motion.span>
              </button>

              {/* Answer with smooth animation */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0, y: -4 }}
                    animate={{ height: "auto", opacity: 1, y: 0 }}
                    exit={{ height: 0, opacity: 0, y: -4 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-zinc-600 leading-relaxed pb-2 sm:pb-3 ps-11 sm:ps-13 lg:ps-15">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FAQ;
