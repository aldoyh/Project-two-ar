"use client";
import React from "react";
import Navbar from "@/components/landing-page/navbar/navbar";
import Footer from "@/components/landing-page/footer/footer";
import { motion } from "motion/react";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#F9EFE3] text-zinc-900 pt-32 pb-20 selection:bg-[#FF2F00] selection:text-white">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-sm font-mono uppercase tracking-[0.3em] text-[#FF2F00] mb-6 block">
              تطوّر القيمة
            </span>
            <h1 className="text-6xl md:text-8xl font-medium tracking-tighter leading-[0.9] mb-8">
              نبني <br />
              <span className="italic font-serif text-zinc-400">
                طبقة أصول المبدعين.
              </span>
            </h1>
          </motion.div>
        </section>

        {/* The Split Story Section */}
        <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-40">
          {/* LEFT: The Letter (Aesthetic Focus) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative group"
          >
            {/* Subtle offset background for a 'stacked paper' look */}
            <div className="absolute inset-0 bg-zinc-200 translate-x-2 translate-y-2 rounded-sm -z-10 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform duration-500"></div>

            <div className="bg-white border border-zinc-200 p-10 md:p-14 shadow-sm rounded-sm">
              <div className="flex justify-between items-start mb-12">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 mb-1">
                    رسالة من
                  </p>
                  <h3 className="font-serif italic text-2xl text-zinc-800">
                    المؤسس
                  </h3>
                </div>
                <div className="text-end font-mono text-[10px] uppercase tracking-widest text-zinc-300">
                  <div>المرجع: DRA-2025</div>
                  <div>التاريخ: 20 يناير 2026</div>
                </div>
              </div>

              <div className="space-y-6 text-lg leading-relaxed text-zinc-700 font-light">
                <p>
                  قبل أن أكون مؤسساً، كنت مجرد طالب—
                  <span className="text-zinc-900 font-medium">Atharv</span>
                  —نشأت أتابع مبدعيّ المفضلين وهم يبنون عوالم من لا شيء.
                </p>
                <p className="italic font-serif text-xl text-zinc-900 border-s-2 border-[#FF2F00] ps-6 py-2 my-8">
                  "لماذا يبدو دعم نمو المبدع وقتاً ضائعاً، بينما نؤمن بمستقبله بقدر إيماننا بأي شركة ناشئة؟"
                </p>
                <p>
                  يستثمر المعجبون رصيداً عاطفياً ضخماً دون جسر مالي يربطهم. ويعتمد المبدعون على إعلانات غير متوقعة. لذلك بنيت{" "}
                  <span className="text-[#FF2F00] font-medium">Project-1</span>
                  لتحويل ذلك الإيمان العاطفي إلى فئة أصول منظمة وشفافة.
                </p>
              </div>

              <div className="mt-14 pt-10 border-t border-zinc-100 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex flex-col">
                  <span className="font-mono text-[10px] uppercase text-[#FF2F00]">
                    Atharv
                  </span>
                  <span className="text-[9px] text-zinc-400 uppercase tracking-tighter italic">
                    المؤسس
                  </span>
                </div>
                <div className="font-serif italic text-zinc-400 text-sm">
                  إلى الأمام.
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: رسالتنا (Clean & Bold) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:pt-10"
          >
            <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-zinc-400 mb-12 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-zinc-300"></span> رسالتنا
            </h2>

            <div className="space-y-16">
              <div className="group">
                <h4 className="text-3xl font-semibold mb-4 tracking-tight group-hover:text-[#FF2F00] transition-colors duration-300">
                  مواءمة الحوافز.
                </h4>
                <p className="text-zinc-500 text-lg leading-relaxed max-w-md">
                  نؤمن بأن المعجبين يجب أن يكونوا أكثر من مشاهدين. مهمتنا تحويل العلاقة بين المبدع ومعجبيه من استهلاك سلبي إلى مشاركة مالية فاعلة.
                </p>
              </div>

              <div className="group border-s-2 border-zinc-200 ps-8 hover:border-[#FF2F00] transition-colors duration-500">
                <h4 className="text-3xl font-semibold mb-4 tracking-tight">
                  نمو شفاف.
                </h4>
                <p className="text-zinc-500 text-lg leading-relaxed max-w-md">
                  بعيداً عن الخوارزميات غير الواضحة. نستخدم منحنيات ربط على السلسلة لضمان إنشاء القيمة وتوزيعها بعدل رياضي، لا بأهواء المنصات.
                </p>
              </div>

              <div className="group">
                <h4 className="text-3xl font-semibold mb-4 tracking-tight group-hover:text-[#FF2F00] transition-colors duration-300">
                  المبدع السيّد.
                </h4>
                <p className="text-zinc-500 text-lg leading-relaxed max-w-md">
                  هدفنا منح المبدعين الأدوات لامتلاك حصصهم، ليتفرغوا لما يجيدونه بينما يدفع مجتمعهم توسعهم.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Final Statement / CTA */}
        <section className="max-w-5xl mx-auto px-6 text-center py-24 bg-zinc-900 rounded-[4rem] text-[#F9EFE3] relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute top-0 end-0 w-64 h-64 bg-[#FF2F00] blur-[120px] opacity-10 pointer-events-none"></div>

          <h2 className="text-5xl md:text-7xl font-medium mb-8 tracking-tighter">
            ابنِ مستقبل تمويل <br /> المبدعين.
          </h2>
          <p className="text-zinc-400 mb-12 text-lg max-w-xl mx-auto">
            انضم إلى قائمة الانتظار لتكون من أوائل من يستكشفون طبقة الأصول الجديدة لاقتصاد المبدعين.
          </p>
          <a
            href="/#waitlist-email-input"
            className="text-sm sm:text-base lg:text-lg xl:text-xl border border-zinc-900 bg-linear-to-t from-[#FF2F00] to-[#f5775b] cursor-pointer hover:from-[#FF2F00] hover:to-[#FF2F00] font-semibold text-white px-4 sm:px-5 lg:px-6 xl:px-7 py-2 sm:py-2.5 lg:py-3 rounded-full transition-all duration-300 relative z-50 inline-block"
          >
            Join Waitlist
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
