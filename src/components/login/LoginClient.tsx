"use client";

import { useAuth } from "@/hooks/supabase/useAuth";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";

export const LoginClient = () => {
    const [accessKey, setAccessKey] = useState("");
    const [showKey, setShowKey] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const router = useRouter();
    const { isAuthenticated, signInWithKey } = useAuth();

    useEffect(() => {
        if (isAuthenticated) {
            router.replace("/dashboard");
        }
    }, [isAuthenticated, router]);

    async function handleLogin(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError(null);
        setIsSubmitting(true);

        const res = await signInWithKey(accessKey);

        if (res.error) {
            setError(res.error);
            setIsSubmitting(false);
        } else {
            router.replace("/dashboard");
        }
    }

    return (
        <main className="flex min-h-screen w-full items-center justify-center bg-bg px-5 py-6">
            <div className="flex w-full max-w-95 flex-col gap-5">
                <header className="flex flex-col gap-1.5">
                    <h1 className="font-heading text-[26px] font-medium leading-[1.15] tracking-tight text-text">
                        A Nossa Jornada
                    </h1>
                    <p className="text-sm text-text-secondary">Digite a chave de acesso para entrar no painel.</p>
                </header>

                {error && (
                    <div className="flex items-center gap-2.5 rounded-sm border border-[#fecaca] bg-danger-subtle px-3.5 py-3 text-[13px] font-medium text-danger">
                        {error}
                    </div>
                )}

                <form className="flex flex-col gap-4" onSubmit={handleLogin}>
                    <div className="flex flex-col">
                        <label htmlFor="accessKey" className="mb-1.5 inline-block text-[13px] font-medium text-text">
                            Chave de acesso
                        </label>
                        <div className="relative flex items-center">
                            <input
                                id="accessKey"
                                name="accessKey"
                                type={showKey ? "text" : "password"}
                                value={accessKey}
                                onChange={(e) => setAccessKey(e.target.value)}
                                className="w-full rounded-sm border border-border bg-surface py-2.25 pr-10 pl-3 text-sm leading-normal text-text transition-colors duration-140 ease-out-smooth placeholder:text-text-muted hover:not-disabled:border-border-strong focus:border-text focus:outline-none disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-text-muted"
                                placeholder="Digite sua chave…"
                                autoComplete="current-password"
                                spellCheck={false}
                                required
                            />
                            <button
                                type="button"
                                className="absolute right-1.5 flex h-7.5 w-7.5 cursor-pointer items-center justify-center border-0 bg-transparent text-text-muted transition-colors duration-140 ease-out-smooth hover:text-text"
                                onClick={() => setShowKey((prev) => !prev)}
                                aria-label={showKey ? "Ocultar chave" : "Mostrar chave"}
                            >
                                {showKey ? (
                                    <EyeOff size={16} aria-hidden="true" />
                                ) : (
                                    <Eye size={16} aria-hidden="true" />
                                )}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-primary bg-primary px-4 text-[13.5px] font-medium leading-none text-on-primary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-primary-hover hover:not-disabled:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45"
                        disabled={isSubmitting || !accessKey.trim()}
                    >
                        {isSubmitting ? "Entrando…" : "Entrar"}
                    </button>
                </form>

                <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 self-start text-[13.5px] text-text-secondary transition-colors duration-140 ease-out-smooth hover:text-text"
                >
                    <ArrowLeft size={14} aria-hidden="true" />
                    <span>Voltar para o site</span>
                </Link>
            </div>
        </main>
    );
};
