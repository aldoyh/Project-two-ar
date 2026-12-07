import React from "react";
import FeaturesHeader from "./features-header";
import FeatureCard from "./feature-card";
import MiniCardSection from "./mini-card-section";
import Tagline from "./tagline";

interface FeatureItem {
  title: string;
  desc: string;
  img: string;
  icon: string;
}

const FEATURES_DATA: FeatureItem[] = [
  {
    title: "رأس مال مستدام للمبدعين",
    desc: "يجمع المبدعون رأس مال مسبقاً عبر إصدار رموز بلوكتشين مرتبطة بالعوائد، ما يتيح تحقيق دخل طويل الأجل وشفاف دون إعلانات أو اعتماد على الرعايات أو التنازل عن الحصص.",
    img: "/images/features/bitcoin.png",
    icon: "/images/features/earning.png",
  },
  {
    title: "المشاركة في نمو المبدعين",
    desc: "يمكن للداعمين شراء رموز بلوكتشين مدعومة بالمبدعين والاحتفاظ بها، وهي تمثّل مشاركة في نمو المبدع، مع تسعير شفاف وتسوية على السلسلة.",
    img: "/images/features/portfolio.png",
    icon: "/images/features/trading.png",
  },
  {
    title: "الطرح الأولي للعوائد (IRO)",
    desc: "يُطلق المبدعون رموزاً مدعومة بالعوائد عبر عملية إصدار منظمة تحدد القيمة والمعروض وشروط الإصدار قبل إتاحتها للجمهور.",
    img: "/images/features/ipo.png",
    icon: "/images/features/rocket.png",
  },
  {
    title: "سيولة مبدئية ← أسواق دفتر الأوامر",
    desc: "تُوفَّر السيولة المبدئية عبر منحنى ربط آلي على السلسلة. وبعد بلوغ حدود النضج، تنتقل الرموز إلى سوق مفتوح قائم على دفتر الأوامر لاكتشاف الأسعار.",
    img: "/images/features/tbc.png",
    icon: "/images/features/curve.png",
  },
];

const Features: React.FC = () => {
  return (
    <section className="px-2 sm:px-4 lg:px-6 w-full mt-10 sm:mt-16 lg:mt-20">
      <div className="h-fit w-full bg-[#0F0F0F] rounded-2xl sm:rounded-3xl lg:rounded-4xl px-4 sm:px-8 lg:px-12 xl:px-20">
        <FeaturesHeader />

        {/* Grid of Feature Cards */}
        <div className="border-4 sm:border-6 border-zinc-900 rounded-2xl sm:rounded-3xl lg:rounded-4xl grid grid-cols-1 lg:grid-cols-2 w-full mb-6 sm:mb-8 lg:mb-10 p-1 sm:p-2 gap-1 sm:gap-2">
          {FEATURES_DATA.map((item, idx) => (
            <FeatureCard key={idx} {...item} />
          ))}
        </div>

        {/* Center Showcase */}
        <Tagline />

        {/* Mini Feature Cards */}
        <MiniCardSection />
      </div>
    </section>
  );
};

export default Features;
