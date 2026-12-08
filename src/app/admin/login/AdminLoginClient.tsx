"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Loader2, ShieldCheck } from "lucide-react";

export default function AdminLoginClient() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            const res = await signIn("credentials", {
                redirect: false,
                email,
                password,
                callbackUrl: "/admin/dashboard",
            });

            if (!res || res.error || !res.ok) {
                setError("E-posta veya şifre hatalı.");
                return;
            }
            router.replace(res.url || "/admin/dashboard");
        } catch {
            setError("Bağlantı hatası oluştu. Lütfen tekrar deneyin.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center bg-[#f9f7f3] px-6">
            <div className="w-full max-w-sm">
                <div className="mb-10 flex flex-col items-center text-center">
                    <Image src="/brand/ZYGLogo.png" alt="ZYGSOFT" width={160} height={32} className="h-8 w-auto mb-6" priority />
                    <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#343131]/55">
                        <ShieldCheck size={14} className="text-[#e6c800]" />
                        Yönetim Paneli
                    </div>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-[#343131]/70">E-posta</label>
                        <input
                            id="email"
                            type="email"
                            autoComplete="username"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full rounded-xl border border-[#343131]/15 bg-white px-4 py-3 text-sm text-[#343131] outline-none transition focus:border-[#e6c800] focus:ring-2 focus:ring-[#e6c800]/30"
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="mb-1.5 block text-xs font-semibold text-[#343131]/70">Şifre</label>
                        <input
                            id="password"
                            type="password"
                            autoComplete="current-password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full rounded-xl border border-[#343131]/15 bg-white px-4 py-3 text-sm text-[#343131] outline-none transition focus:border-[#e6c800] focus:ring-2 focus:ring-[#e6c800]/30"
                        />
                    </div>

                    {error && <p role="alert" className="text-sm font-medium text-red-600">{error}</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#343131] px-4 py-3.5 text-sm font-bold text-white transition hover:bg-[#e6c800] hover:text-[#343131] disabled:opacity-60"
                    >
                        {loading ? <Loader2 size={16} className="animate-spin" /> : null}
                        Giriş Yap
                    </button>
                </form>
            </div>
        </main>
    );
}
