import { defineRouting } from "next-intl/routing";

/**
 * Internal paths (App Router folders under `[locale]/…`) → localized URL segments.
 * - `tr`: Türkçe sluglar
 * - `en`: İngilizce sluglar
 */
export const routing = defineRouting({
    locales: ["en", "tr"],
    defaultLocale: "tr",
    localePrefix: "as-needed",
    pathnames: {
        "/portfolio": {
            tr: "/projeler",
            en: "/projects",
        },
        "/portfolio/[slug]": {
            tr: "/projeler/[slug]",
            en: "/projects/[slug]",
        },
        "/blog": { tr: "/blog-haberler", en: "/blog" },
        "/blog/[slug]": { tr: "/blog-haberler/[slug]", en: "/blog/[slug]" },
        "/blog/category/[slug]": { tr: "/blog-haberler/kategori/[slug]", en: "/blog/category/[slug]" },
        "/blog/tag/[slug]": { tr: "/blog-haberler/etiket/[slug]", en: "/blog/tag/[slug]" },
        "/news": { tr: "/haberler", en: "/news" },
        "/news/[slug]": { tr: "/haberler/[slug]", en: "/news/[slug]" },
        "/terms": { tr: "/terms", en: "/terms" },
        "/privacy": { tr: "/privacy", en: "/privacy" },
        "/kvkk": { tr: "/kvkk", en: "/kvkk" },
    },
});

/** Helper: projects list path for a locale */
export function getProjectsPath(locale: string): string {
    return locale === "en" ? "/en/projects" : "/projeler";
}

/** Helper: project detail path for a locale */
export function getProjectDetailPath(locale: string, slug: string): string {
    return locale === "en" ? `/en/projects/${slug}` : `/projeler/${slug}`;
}
