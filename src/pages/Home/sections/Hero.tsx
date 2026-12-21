import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { gsap } from "@/lib/gsap";
import type { Setting } from "@/types";
import { timeDiff } from "@/utils/timeDiff";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "./Hero.module.css";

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

    useLayoutEffect(() => {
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
        <section className={styles.hero} ref={heroRef}>
            <div className={styles.inner}>
                <h1
                    className={styles.stack}
                    aria-label={`${time.years} ${time.years === 1 ? "Ano" : "Anos"}, ${time.months} ${time.months === 1 ? "Mês" : "Meses"} e ${time.days} ${time.days === 1 ? "Dia" : "Dias"}`}
                >
                    <AnimatedNumber value={time.years} duration={1.8} delay={0.35} className={styles.number} />
                    <span className={styles.unit} data-hero-item="">
                        {time.years === 1 ? "Ano" : "Anos"}
                    </span>

                    <AnimatedNumber value={time.months} duration={2.0} delay={0.5} className={styles.number} />
                    <span className={styles.unit} data-hero-item="">
                        {time.months === 1 ? "Mês" : "Meses"}
                    </span>

                    <AnimatedNumber value={time.days} duration={2.1} delay={0.65} className={styles.number} />
                    <span className={styles.unit} data-hero-item="">
                        {time.days === 1 ? "Dia" : "Dias"}
                    </span>
                </h1>
            </div>
        </section>
    );
};
