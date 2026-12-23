"use client";

import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { useIsomorphicLayoutEffect } from "@/hooks/animation/useIsomorphicLayoutEffect";
import { gsap } from "@/lib/gsap";
import type { Setting } from "@/types";
import { timeDiff } from "@/utils/timeDiff";
import { useEffect, useRef, useState } from "react";

interface HeroProps {
    settings: Setting | null;
}

export const Hero = ({ settings }: HeroProps) => {
    const [time, setTime] = useState(() =>
        settings?.relationship_start_date
            ? timeDiff(settings.relationship_start_date)
            : { years: 0, months: 0, days: 0, totalDays: 0 },
    );
    const heroRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!settings?.relationship_start_date) return;

        const startDate = settings.relationship_start_date;
        const interval = window.setInterval(
            () => {
                setTime(timeDiff(startDate));
            },
            1000 * 60 * 60,
        );

        return () => window.clearInterval(interval);
    }, [settings?.relationship_start_date]);

    useIsomorphicLayoutEffect(() => {
        if (!heroRef.current) return;

        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const ctx = gsap.context(() => {
                gsap.from("[data-hero-item]", {
                    y: 18,
                    opacity: 0,
                    duration: 0.85,
                    delay: 0.12,
                    stagger: 0.1,
                    ease: "power3.out",
                    clearProps: "transform,opacity",
                });
            }, heroRef);

            return () => ctx.revert();
        });

        return () => mm.revert();
    }, []);

    return (
        <section
            className="flex min-h-[76svh] w-full items-center justify-center px-6 pt-20 pb-18 md:min-h-[78svh] md:px-12 md:pt-24 md:pb-22"
            ref={heroRef}
        >
            <div className="mx-auto flex w-full max-w-280 justify-center">
                <h1
                    className="grid grid-cols-[auto_auto] items-baseline gap-x-5 gap-y-2 font-heading text-[clamp(44px,8vw,88px)] font-medium tabular-nums leading-[1.02] tracking-[-0.035em] md:gap-x-7 md:gap-y-2.5"
                    aria-label={`${time.years} ${time.years === 1 ? "Ano" : "Anos"}, ${time.months} ${time.months === 1 ? "Mês" : "Meses"} e ${time.days} ${time.days === 1 ? "Dia" : "Dias"}`}
                >
                    <AnimatedNumber value={time.years} duration={1.8} delay={0.35} className="text-right text-text" />
                    <span className="text-left text-text-muted" data-hero-item="">
                        {time.years === 1 ? "Ano" : "Anos"}
                    </span>

                    <AnimatedNumber value={time.months} duration={2.0} delay={0.5} className="text-right text-text" />
                    <span className="text-left text-text-muted" data-hero-item="">
                        {time.months === 1 ? "Mês" : "Meses"}
                    </span>

                    <AnimatedNumber value={time.days} duration={2.1} delay={0.65} className="text-right text-text" />
                    <span className="text-left text-text-muted" data-hero-item="">
                        {time.days === 1 ? "Dia" : "Dias"}
                    </span>
                </h1>
            </div>
        </section>
    );
};
