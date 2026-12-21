import { SectionHeader } from "@/components/ui/SectionHeader";
import { gsap, scheduleScrollRefresh, ScrollTrigger } from "@/lib/gsap";
import { KitchenCard } from "@/pages/Home/components/KitchenCard";
import type { Recipe } from "@/types";
import { useLayoutEffect, useRef } from "react";
import styles from "./Kitchen.module.css";

interface KitchenProps {
    recipes: Recipe[];
}

export const Kitchen = ({ recipes }: KitchenProps) => {
    const sectionRef = useRef<HTMLElement>(null);

    useLayoutEffect(() => {
        if (!recipes || recipes.length === 0 || !sectionRef.current) return;

        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const ctx = gsap.context(() => {
                const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
                gsap.set(items, { y: 20, opacity: 0 });

                ScrollTrigger.batch(items, {
                    start: "top 90%",
                    once: true,
                    onEnter: (batch) => {
                        gsap.to(batch, {
                            y: 0,
                            opacity: 1,
                            duration: 0.65,
                            stagger: 0.06,
                            ease: "power3.out",
                            clearProps: "transform,opacity",
                        });
                    },
                });
            }, sectionRef);

            scheduleScrollRefresh();
            return () => ctx.revert();
        });

        return () => mm.revert();
    }, [recipes]);

    if (!recipes || recipes.length === 0) return null;

    return (
        <section className={styles.kitchen_section} id="kitchen" ref={sectionRef}>
            <div className={styles.section_inner}>
                <div data-reveal="">
                    <SectionHeader title="Cozinha" />
                </div>

                <div className={styles.list}>
                    {recipes.map((recipe, index) => (
                        <KitchenCard key={recipe.id} recipe={recipe} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};
