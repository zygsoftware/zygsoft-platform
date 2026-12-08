"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { servicesData } from "@/lib/servicesData";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BlockReveal } from "@/components/ui/reveal";

export default function Services() {
    const t = useTranslations("Services");
    const locale = useLocale();
    const lang = locale === "en" ? "en" : "tr";

    const sectionLabel = lang === "en" ? "Services" : "Hizmetler";
    const detailCta = lang === "en" ? "Details" : "Detaylar";
    const finalTitle = lang === "en" ? "Not sure which service fits?" : "Hangisi size uygun, emin değil misiniz?";
    const finalBody = lang === "en"
        ? "Tell us about your business and we will recommend the right path together."
        : "İşletmenizi anlatın, size en uygun yolu birlikte belirleyelim.";
    const finalButton = lang === "en" ? "Get in touch" : "İletişime Geçin";

    const slugs = Object.keys(servicesData);

    return (
        <>
            <Header />
            <main className="min-h-screen bg-[#f9f7f3]">
                <section className="pt-40 pb-16">
                    <div className="container mx-auto px-6 max-w-6xl">
                        <BlockReveal>
                            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#343131]/50">
                                {sectionLabel}
                            </span>
                            <h1
                                className="mt-5 max-w-3xl font-display font-extrabold tracking-tight text-[#343131]"
                                style={{ fontSize: "clamp(40px,5.5vw,76px)", lineHeight: 1.04 }}
                            >
                                {t("title")}
                            </h1>
                            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#343131]/60">
                                {t("subtitle")}
                            </p>
                        </BlockReveal>
                    </div>
                </section>

                <section className="pb-24">
                    <div className="container mx-auto px-6 max-w-6xl">
                        <ul className="border-t border-[#343131]/12">
                            {slugs.map((slug, index) => {
                                const entry = servicesData[slug][lang];
                                return (
                                    <li key={slug} className="border-b border-[#343131]/12">
                                        <Link
                                            href={`/services/${slug}`}
                                            className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-6 gap-y-2 py-8 md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.2fr)_auto] md:gap-x-10 md:py-10"
                                        >
                                            <span className="text-sm font-bold tabular-nums text-[#343131]/35">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <h2 className="font-display text-2xl font-bold tracking-tight text-[#343131] transition-colors group-hover:text-[#343131] md:text-3xl">
                                                {entry.title}
                                            </h2>
                                            <p className="col-start-2 row-start-2 text-[15px] leading-relaxed text-[#343131]/60 md:col-start-3 md:row-start-1">
                                                {entry.subtitle}
                                            </p>
                                            <span className="row-span-2 flex h-11 w-11 items-center justify-center rounded-full border border-[#343131]/15 text-[#343131] transition-all duration-300 group-hover:border-[#e6c800] group-hover:bg-[#e6c800] md:row-span-1" aria-label={detailCta}>
                                                <ArrowUpRight size={18} />
                                            </span>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </section>

                <section className="bg-[#343131] py-20">
                    <div className="container mx-auto px-6 max-w-3xl text-center">
                        <h2 className="font-display font-extrabold text-white" style={{ fontSize: "clamp(28px,3.2vw,44px)" }}>
                            {finalTitle}
                        </h2>
                        <p className="mx-auto mt-4 max-w-xl text-white/65">{finalBody}</p>
                        <Link
                            href="/contact"
                            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#e6c800] px-8 py-4 text-[11px] font-black uppercase tracking-[0.2em] text-[#343131] transition-colors hover:bg-white"
                        >
                            {finalButton} <ArrowRight size={16} />
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
