import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "إعداد المبدع | منصة المبدعين",
  description: "انضم إلى اقتصاد المبدعين.",
};

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen bg-white">{children}</div>;
}
