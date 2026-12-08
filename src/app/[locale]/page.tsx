"use client";

import dynamic from "next/dynamic";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { SolutionsSection } from "@/components/home/SolutionsSection";
import { ContactSection } from "@/components/home/ContactSection";
import { useTranslations } from "next-intl";

const PortfolioPreview = dynamic(
  () => import("@/components/home/PortfolioPreview").then((mod) => mod.PortfolioPreview),
  {
    ssr: false,
    loading: () => <div className="min-h-[520px] w-full bg-[#f9f7f3]" aria-hidden />,
  },
);
const HomepageBlogSection = dynamic(
  () => import("@/components/blog/HomepageBlogSection").then((mod) => mod.HomepageBlogSection),
  {
    ssr: false,
    loading: () => <div className="min-h-[520px] w-full bg-[#f3f0ea]" aria-hidden />,
  },
);

export default function Home() {
  const t = useTranslations("Homepage");

  return (
    <div className="relative min-h-screen bg-white text-[#343131] selection:bg-[#e6c800] selection:text-[#343131] overflow-x-hidden">
      <Header />

      <main className="relative z-10">
        <HeroSection />
        <SolutionsSection />
        <PortfolioPreview />
        <HomepageBlogSection />
        <ContactSection
          title={t("contactStrip.title")}
          subtitle={t("contactStrip.subtitle")}
        />
      </main>

      <Footer />
    </div>
  );
}
