"use client";

import { SectionHeader } from "@/components/ui/SectionHeader";
import { useIsomorphicLayoutEffect } from "@/hooks/animation/useIsomorphicLayoutEffect";
import { gsap, scheduleScrollRefresh, ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import type { Chapter } from "@/types";
import { Check } from "lucide-react";
import { useRef } from "react";

interface ChaptersProps {
    chapters: Chapter[];
}

export const Chapters = ({ chapters }: ChaptersProps) => {
    const sectionRef = useRef<HTMLElement>(null);

    useIsomorphicLayoutEffect(() => {
        if (!chapters || chapters.length === 0 || !sectionRef.current) return;

        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const ctx = gsap.context(() => {
                const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
                gsap.set(items, { y: 14, opacity: 0 });

                ScrollTrigger.batch(items, {
                    start: "top 92%",
                    once: true,
                    onEnter: (batch) => {
                        gsap.to(batch, {
                            y: 0,
                            opacity: 1,
                            duration: 0.5,
                            stagger: 0.04,
                            ease: "power2.out",
                            clearProps: "transform,opacity",
                        });
                    },
                });
            }, sectionRef);

            scheduleScrollRefresh();
            return () => ctx.revert();
        });

        return () => mm.revert();
    }, [chapters]);

    if (!chapters || chapters.length === 0) return null;

    const completedCount = chapters.filter((c) => c.status === "concluido").length;

    return (
        <section
            className="w-full scroll-mt-8 border-t border-border px-6 pt-16 pb-24 md:px-12 md:pt-22 md:pb-30"
            id="chapters"
            ref={sectionRef}
        >
            <div className="mx-auto w-full max-w-280">
                <div
                    className="flex w-full flex-wrap items-baseline justify-between gap-3 [&>header]:mb-7 [&>header]:w-auto"
                    data-reveal=""
                >
                    <SectionHeader title="Planos" />
                    <span className="text-[13.5px] tabular-nums text-text-muted">
                        {completedCount} de {chapters.length} concluídos
                    </span>
                </div>

                <ul className="grid w-full list-none grid-cols-1 gap-x-12 border-t border-border md:grid-cols-2">
                    {chapters.map((chapter) => {
                        const isCompleted = chapter.status === "concluido";

                        return (
                            <li
                                key={chapter.id}
                                className="flex items-center gap-3.5 border-b border-border py-4.5"
                                data-reveal=""
                            >
                                <span
                                    className={cn(
                                        "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-[1.5px] border-border-strong text-on-primary",
                                        isCompleted && "border-text bg-text",
                                    )}
                                    aria-hidden="true"
                                >
                                    {isCompleted && <Check size={12} strokeWidth={2.5} />}
                                </span>

                                <span
                                    className={cn(
                                        "min-w-0 flex-1 font-heading text-[17px] font-normal leading-[1.35] text-text",
                                        isCompleted && "text-text-muted line-through",
                                    )}
                                >
                                    {chapter.title}
                                </span>

                                <span className="whitespace-nowrap text-[12.5px] text-text-muted">
                                    {isCompleted ? "Concluído" : "Pendente"}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
};
