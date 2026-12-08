import type { NextAuthOptions } from "next-auth";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

/**
 * Yalnızca site sahibine ait admin girişi.
 * Müşteri/misafir hesabı, kayıt veya şifre sıfırlama akışı yoktur.
 */
export const authOptions: NextAuthOptions = {
    secret: process.env.NEXTAUTH_SECRET,
    providers: [
        CredentialsProvider({
            name: "Admin",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) return null;

                const user = await prisma.user.findUnique({
                    where: { email: credentials.email.trim().toLowerCase() },
                });

                if (!user || user.role !== "admin" || user.status !== "active" || !user.password) {
                    return null;
                }

                const ok = await bcrypt.compare(credentials.password, user.password);
                if (!ok) return null;

                return { id: user.id, email: user.email, name: user.name, role: user.role };
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.role = (user as { role?: string }).role;
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.id = (token.id as string) ?? "";
                session.user.role = token.role as string | undefined;
            }
            return session;
        },
    },
    session: { strategy: "jwt", maxAge: 60 * 60 * 12 },
    pages: {
        signIn: "/admin/login",
        error: "/admin/login",
    },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
