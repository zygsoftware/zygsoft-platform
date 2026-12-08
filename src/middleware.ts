import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    // Admin paneli: yalnızca admin rolü
    if (pathname.startsWith("/admin")) {
        const isLogin = pathname === "/admin/login";
        const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
        const isAdmin = token?.role === "admin";

        if (!isLogin && !isAdmin) {
            return NextResponse.redirect(new URL("/admin/login", req.url));
        }
        if (isLogin && isAdmin) {
            return NextResponse.redirect(new URL("/admin/dashboard", req.url));
        }
        if (pathname === "/admin") {
            return NextResponse.redirect(new URL("/admin/dashboard", req.url));
        }
        return NextResponse.next();
    }

    // Eski müşteri adresleri artık yok: ana sayfaya yönlendir
    const legacy = /^\/(en\/)?(login|register|forgot-password|reset-password|verify-email|verify-email-required|dashboard|panel|payment|odeme|document-tools|hukuk-araclari-paketi|legal-toolkit|dijital-urunler)(\/|$)/;
    if (legacy.test(pathname)) {
        const home = pathname.startsWith("/en") ? "/en" : "/";
        return NextResponse.redirect(new URL(home, req.url), 308);
    }

    return intlMiddleware(req);
}

export const config = {
    matcher: ["/((?!api|_next|.*\\..*).*)"],
};
