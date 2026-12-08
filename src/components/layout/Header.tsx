"use client";

import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export function Header() {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isServicesOpen, setIsServicesOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 40);
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    const nav = useTranslations("Navigation");
    const s = useTranslations("Services");

    const servicesLinks = [
        { name: s("webDev"), href: "/services/web-ve-uygulama-gelistirme" },
        { name: s("branding"), href: "/services/marka-kimligi-ve-grafik-tasarim" },
        { name: s("digitalStrategy"), href: "/services/dijital-strateji-ve-pazarlama" },
        { name: s("socialMedia"), href: "/services/sosyal-medya-yonetimi" },
        { name: s("adsManagement"), href: "/services/google-ads-ve-meta-pixel-reklam-yonetimi" },
    ];

    const isHome = pathname === "/" || pathname === "/tr" || pathname === "/en";

    return (
        <>
            <header
                className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 border-b ${isScrolled
                    ? "bg-white/85 backdrop-blur-xl border-[#343131]/8 py-3"
                    : "bg-white/40 backdrop-blur-xl border-transparent py-4"
                    }`}
            >
                <div className="container mx-auto px-6 lg:px-8 flex items-center justify-between h-[48px]">
                    <Link href="/" className="flex items-center" aria-label="ZYGSOFT">
                        <Image
                            src="/brand/ZYGLogo.png"
                            alt="ZYGSOFT"
                            className="h-10 w-auto"
                            width={200}
                            height={40}
                            priority
                        />
                    </Link>

                    <nav className="hidden md:flex items-center gap-8">
                        <NavLink href="/" active={isHome}>{nav("home")}</NavLink>

                        <div
                            className="relative"
                            onMouseEnter={() => setIsServicesOpen(true)}
                            onMouseLeave={() => setIsServicesOpen(false)}
                        >
                            <Link
                                href="/services"
                                className={`flex items-center gap-1.5 text-[13px] font-bold tracking-tight transition-colors ${pathname.includes("/services") ? "text-[#343131]" : "text-[#343131]/65 hover:text-[#343131]"}`}
                            >
                                {nav("services")}
                                <ChevronDown size={14} className={`transition-transform duration-300 ${isServicesOpen ? "rotate-180" : ""}`} />
                            </Link>
                            <AnimatePresence>
                                {isServicesOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        transition={{ duration: 0.18 }}
                                        className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-72"
                                    >
                                        <div className="bg-white border border-[#343131]/10 shadow-xl rounded-2xl p-2">
                                            {servicesLinks.map((link) => (
                                                <Link
                                                    key={link.href}
                                                    href={link.href}
                                                    className="group flex items-center justify-between px-4 py-3 text-[14px] font-semibold text-[#343131]/80 hover:bg-[#f9f7f3] hover:text-[#343131] rounded-xl transition-colors"
                                                >
                                                    {link.name}
                                                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                                </Link>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <NavLink href="/portfolio" active={pathname.includes("/portfolio") || pathname.includes("/projeler") || pathname.includes("/projects")}>{nav("portfolio")}</NavLink>
                        <NavLink href="/about" active={pathname.includes("/about")}>{nav("about")}</NavLink>
                        <NavLink href="/blog" active={pathname.includes("/blog") || pathname.includes("/haberler") || pathname.includes("/news")}>{nav("blog")}</NavLink>
                    </nav>

                    <div className="hidden md:flex items-center gap-4">
                        <LanguageSwitcher isScrolled={isScrolled} />
                        <Link
                            href="/contact"
                            className="font-button-force bg-[#343131] !text-white text-[11px] font-black uppercase tracking-[0.18em] py-3 px-6 rounded-full hover:bg-[#e6c800] hover:!text-[#343131] transition-colors"
                        >
                            {nav("contact")}
                        </Link>
                    </div>

                    <button
                        onClick={() => setIsMobileMenuOpen((v) => !v)}
                        className="md:hidden p-2 text-[#343131] rounded-lg"
                        aria-label="Menu"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </header>

            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 top-[72px] z-[90] bg-[#f9f7f3] flex flex-col p-8 overflow-y-auto md:hidden"
                    >
                        {[
                            { name: nav("home"), href: "/" },
                            { name: nav("services"), href: "/services" },
                            { name: nav("portfolio"), href: "/portfolio" },
                            { name: nav("about"), href: "/about" },
                            { name: nav("blog"), href: "/blog" },
                            { name: nav("contact"), href: "/contact" },
                        ].map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-2xl font-bold text-[#343131] py-4 border-b border-[#343131]/10"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="mt-6">
                            <LanguageSwitcher isScrolled />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

function NavLink({ href, active, children }: { href: string; active?: boolean; children: React.ReactNode }) {
    return (
        <Link
            href={href}
            aria-current={active ? "page" : undefined}
            className={`group relative text-[13px] font-bold tracking-tight transition-colors ${active ? "text-[#343131]" : "text-[#343131]/65 hover:text-[#343131]"}`}
        >
            {children}
            <span className={`absolute -bottom-1 left-0 h-0.5 rounded-full bg-[#e6c800] transition-all duration-200 ${active ? "w-full" : "w-0 group-hover:w-full"}`} />
        </Link>
    );
}
