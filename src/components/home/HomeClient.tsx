"use client";

import { Chapters } from "@/components/home/sections/Chapters";
import { Hero } from "@/components/home/sections/Hero";
import { Kitchen } from "@/components/home/sections/Kitchen";
import { Timeline } from "@/components/home/sections/Timeline";
import { useSmoothScroll } from "@/hooks/animation/useSmoothScroll";
import { useHomeData } from "@/hooks/supabase/useHomeData";
import type { HomeDataPayload } from "@/lib/home-data";
import Link from "next/link";

interface HomeClientProps {
    initialData?: HomeDataPayload | null;
}

export const HomeClient = ({ initialData }: HomeClientProps = {}) => {
    useSmoothScroll();
    const { settings, events, recipes, chapters, ready } = useHomeData(initialData);

    return (
        <div className="flex min-h-screen flex-col bg-bg" id="top">
            <a
                href="#main-content"
                className="absolute -top-25 left-4 z-2000 rounded-sm bg-primary px-4 py-2.5 text-[13px] font-medium text-on-primary transition-[top] duration-140 ease-out-smooth focus:top-4"
            >
                Pular para o conteúdo
            </a>

            <header className="w-full px-6 md:px-12">
                <div className="mx-auto flex h-19 w-full max-w-280 items-center justify-between gap-4">
                    <a
                        href="#top"
                        className="whitespace-nowrap font-heading text-[15px] font-medium tracking-[-0.015em] text-text"
                    >
                        A Nossa Jornada
                    </a>

                    <nav className="flex items-center gap-5 md:gap-7" aria-label="Navegação principal">
                        <a
                            href="#timeline"
                            className="hidden text-sm text-text-secondary transition-colors duration-140 ease-out-smooth hover:text-text min-[520px]:inline"
                        >
                            Momentos
                        </a>
                        <a
                            href="#kitchen"
                            className="hidden text-sm text-text-secondary transition-colors duration-140 ease-out-smooth hover:text-text min-[520px]:inline"
                        >
                            Cozinha
                        </a>
                        <a
                            href="#chapters"
                            className="hidden text-sm text-text-secondary transition-colors duration-140 ease-out-smooth hover:text-text min-[520px]:inline"
                        >
                            Planos
                        </a>
                        <Link
                            href="/dashboard"
                            className="text-sm text-text-secondary transition-colors duration-140 ease-out-smooth hover:text-text"
                        >
                            Painel
                        </Link>
                    </nav>
                </div>
            </header>

            {ready && (
                <>
                    <main id="main-content" className="flex-1">
                        <Hero settings={settings} />
                        <Timeline events={events} />
                        <Kitchen recipes={recipes} />
                        <Chapters chapters={chapters} />
                    </main>

                    <footer className="w-full px-6 md:px-12">
                        <div className="mx-auto flex w-full max-w-280 flex-wrap items-center justify-between gap-4 border-t border-border pt-9 pb-12">
                            <span className="font-heading text-sm font-medium text-text">A Nossa Jornada</span>

                            <div className="flex items-center gap-6">
                                <a
                                    href="https://github.com/Jhnvida/nossa-jornada"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-sm text-text-secondary transition-colors duration-140 ease-out-smooth hover:text-text"
                                >
                                    GitHub
                                </a>
                                <Link
                                    href="/dashboard"
                                    className="text-sm text-text-secondary transition-colors duration-140 ease-out-smooth hover:text-text"
                                >
                                    Painel
                                </Link>
                            </div>
                        </div>
                    </footer>
                </>
            )}
        </div>
    );
};
