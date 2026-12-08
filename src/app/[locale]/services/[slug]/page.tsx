"use client";

import { notFound } from "next/navigation";
import { servicesData } from "@/lib/servicesData";
import { servicePageMeta } from "@/lib/servicePageMeta";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ArrowRight, ArrowLeft, Check, Minus, Plus } from "lucide-react";
import Link from "next/link";
import { use, useState } from "react";
import { BlockReveal } from "@/components/ui/reveal";

function FAQItem({ q, a }: { q: string; a: string }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-[#343131]/12">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
                aria-expanded={isOpen}
            >
                <span className="font-display text-lg font-bold text-[#343131] md:text-xl">{q}</span>
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${isOpen ? "border-[#e6c800] bg-[#e6c800] text-[#343131]" : "border-[#343131]/20 text-[#343131]/60"}`}>
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                </span>
            </button>
            {isOpen && (
                <p className="max-w-2xl pb-7 text-base leading-relaxed text-[#343131]/65 md:text-lg">{a}</p>
            )}
        </div>
    );
}

export default function ServicePage({ params }: { params: Promise<{ slug: string; locale: string }> }) {
    const { slug, locale } = use(params);
    const serviceEntry = servicesData[slug];
    const metaEntry = servicePageMeta[slug];

    if (!serviceEntry || !metaEntry) {
        notFound();
    }

    const lang = locale === "en" ? "en" : "tr";
    const { title, subtitle, content, features, faq: faqs } = serviceEntry[lang];
    const meta = metaEntry[lang];
    const contactHref = lang === "en" ? "/en/contact" : "/contact";
    const servicesHref = lang === "en" ? "/en/services" : "/services";
    const backLabel = lang === "en" ? "All services" : "Tüm hizmetler";

    return (
        <>
            <Header />
            <main className="min-h-screen bg-[#f9f7f3]">
                {/* Hero */}
                <section className="pt-36 pb-20 md:pt-44 md:pb-24">
                    <div className="container mx-auto max-w-5xl px-6">
                        <BlockReveal>
                            <Link href={servicesHref} className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-[#343131]/50 transition-colors hover:text-[#343131]">
                                <ArrowLeft size={14} /> {backLabel}
                            </Link>
                            <h1
                                className="mt-8 font-display font-extrabold tracking-tight text-[#343131]"
                                style={{ fontSize: "clamp(38px,5vw,70px)", lineHeight: 1.04 }}
                            >
                                {title}
                            </h1>
                            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#343131]/62 md:text-xl">
                                {subtitle}
                            </p>
                            <Link
                                href={contactHref}
                                className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#343131] px-8 py-4 text-[11px] font-black uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#e6c800] hover:text-[#343131]"
                            >
                                {meta.ctaButton} <ArrowRight size={16} />
                            </Link>
                        </BlockReveal>
                    </div>
                </section>

                {/* Content */}
                <section className="border-t border-[#343131]/10 bg-white py-20 md:py-24">
                    <div className="container mx-auto max-w-5xl px-6">
                        <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-20">
                            <h2 className="font-display text-3xl font-bold tracking-tight text-[#343131] md:text-4xl">
                                {meta.contentTitle}
                            </h2>
                            <p className="text-lg leading-relaxed text-[#343131]/68">{content}</p>
                        </div>

                        <div className="mt-16 grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-20">
                            <h3 className="font-display text-2xl font-bold tracking-tight text-[#343131]">
                                {meta.gainsTitle}
                            </h3>
                            <ul className="space-y-4">
                                {features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-4 text-[#343131]/85">
                                        <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e6c800]">
                                            <Check size={13} strokeWidth={3} className="text-[#343131]" />
                                        </span>
                                        <span className="leading-relaxed">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-16 grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-20">
                            <h3 className="font-display text-2xl font-bold tracking-tight text-[#343131]">
                                {meta.deliverablesTitle}
                            </h3>
                            <ul className="divide-y divide-[#343131]/10 border-y border-[#343131]/10">
                                {meta.deliverables.map((item, idx) => (
                                    <li key={idx} className="py-4 leading-relaxed text-[#343131]/75">{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Workflow */}
                <section className="py-20 md:py-24">
                    <div className="container mx-auto max-w-5xl px-6">
                        <h2 className="max-w-2xl font-display text-3xl font-bold tracking-tight text-[#343131] md:text-4xl">
                            {meta.workflowTitle}
                        </h2>
                        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#343131]/62">{meta.workflowIntro}</p>

                        <ol className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
                            {meta.workflow.map((step, idx) => (
                                <li key={idx} className="border-t-2 border-[#343131] pt-5">
                                    <span className="text-sm font-bold tabular-nums text-[#e6c800]">
                                        {String(idx + 1).padStart(2, "0")}
                                    </span>
                                    <h3 className="mt-3 font-display text-xl font-bold text-[#343131]">{step.title}</h3>
                                    <p className="mt-2 text-[15px] leading-relaxed text-[#343131]/62">{step.body}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* FAQ */}
                {faqs && faqs.length > 0 && (
                    <section id="service-faq" className="border-t border-[#343131]/10 bg-white py-20 md:py-24">
                        <div className="container mx-auto max-w-3xl px-6">
                            <h2 className="font-display text-3xl font-bold tracking-tight text-[#343131] md:text-4xl">
                                {meta.faqTitle}
                            </h2>
                            <div className="mt-10 border-t border-[#343131]/12">
                                {faqs.map((faq, idx) => (
                                    <FAQItem key={idx} q={faq.q} a={faq.a} />
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* CTA */}
                <section className="bg-[#343131] py-20">
                    <div className="container mx-auto max-w-3xl px-6 text-center">
                        <h2 className="font-display font-extrabold text-white" style={{ fontSize: "clamp(28px,3.2vw,44px)" }}>
                            {meta.ctaTitle}
                        </h2>
                        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/65">{meta.ctaBody}</p>
                        <Link
                            href={contactHref}
                            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#e6c800] px-8 py-4 text-[11px] font-black uppercase tracking-[0.2em] text-[#343131] transition-colors hover:bg-white"
                        >
                            {meta.ctaButton} <ArrowRight size={16} />
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
