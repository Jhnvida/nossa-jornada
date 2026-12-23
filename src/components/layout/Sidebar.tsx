"use client";

import { useAuth } from "@/hooks/supabase/useAuth";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const navItems = [
    { to: "/dashboard", label: "Visão Geral", end: true },
    { to: "/dashboard/timeline", label: "Linha do Tempo", end: false },
    { to: "/dashboard/recipes", label: "Cozinha", end: false },
    { to: "/dashboard/chapters", label: "Planos", end: false },
    { to: "/dashboard/gallery", label: "Galeria", end: false },
    { to: "/dashboard/settings", label: "Configurações", end: false },
];

export const Sidebar = () => {
    const { signOut } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    function handleSignOut() {
        signOut();
        router.replace("/login");
    }

    function closeMobile() {
        setMobileOpen(false);
    }

    return (
        <aside
            className="sticky top-0 z-200 flex w-full flex-col border-b border-border bg-surface min-[860px]:static min-[860px]:h-screen min-[860px]:w-59 min-[860px]:shrink-0 min-[860px]:border-r min-[860px]:border-b-0"
            aria-label="Navegação do painel"
        >
            <div className="flex items-center justify-between gap-3 px-5 py-4 min-[860px]:px-6 min-[860px]:pt-6.5 min-[860px]:pb-5">
                <Link
                    href="/dashboard"
                    className="font-heading text-[15px] font-medium tracking-[-0.015em] text-text"
                    onClick={closeMobile}
                >
                    A Nossa Jornada
                </Link>

                <button
                    type="button"
                    className="flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-sm border border-border bg-transparent text-text min-[860px]:hidden"
                    onClick={() => setMobileOpen((prev) => !prev)}
                    aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
                    aria-expanded={mobileOpen}
                >
                    {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
                </button>
            </div>

            <nav
                className={cn(
                    "flex-1 flex-col justify-between border-t border-border px-3.5 pt-2 pb-4.5 min-[860px]:flex min-[860px]:border-t-0 min-[860px]:px-3.5 min-[860px]:pt-2 min-[860px]:pb-5",
                    mobileOpen ? "flex" : "hidden",
                )}
            >
                <div className="flex flex-col gap-0.5">
                    {navItems.map((item) => {
                        const isActive = item.end
                            ? pathname === item.to
                            : pathname === item.to || pathname.startsWith(`${item.to}/`);

                        return (
                            <Link
                                key={item.to}
                                href={item.to}
                                onClick={closeMobile}
                                className={cn(
                                    "flex w-full items-center rounded-sm px-3 py-2 text-sm font-normal text-text-secondary transition-[color,background-color] duration-140 ease-out-smooth hover:bg-surface-subtle hover:text-text",
                                    isActive && "bg-surface-subtle font-medium text-text",
                                )}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </div>

                <div className="mt-4 flex flex-col gap-1 border-t border-border pt-3.5">
                    <Link
                        href="/"
                        className="flex items-center justify-between rounded-sm px-3 py-2 text-[13.5px] text-text-secondary transition-[color,background-color] duration-140 ease-out-smooth hover:bg-surface-subtle hover:text-text"
                        onClick={closeMobile}
                    >
                        <span>Ver site</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>

                    <button
                        type="button"
                        onClick={handleSignOut}
                        className="w-full cursor-pointer rounded-sm border-0 bg-transparent px-3 py-2 text-left text-[13.5px] text-text-muted transition-[color,background-color] duration-140 ease-out-smooth hover:bg-danger-subtle hover:text-danger"
                    >
                        Sair
                    </button>
                </div>
            </nav>
        </aside>
    );
};
