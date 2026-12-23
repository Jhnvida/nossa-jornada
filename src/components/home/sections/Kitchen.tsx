"use client";

import { KitchenCard } from "@/components/home/components/KitchenCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useIsomorphicLayoutEffect } from "@/hooks/animation/useIsomorphicLayoutEffect";
import { gsap, scheduleScrollRefresh, ScrollTrigger } from "@/lib/gsap";
import type { Recipe } from "@/types";
import { useRef } from "react";

interface KitchenProps {
    recipes: Recipe[];
}

export const Kitchen = ({ recipes }: KitchenProps) => {
    const sectionRef = useRef<HTMLElement>(null);

    useIsomorphicLayoutEffect(() => {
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
        <section
            className="w-full scroll-mt-8 border-t border-border px-6 pt-16 pb-20 md:px-12 md:pt-22 md:pb-26"
            id="kitchen"
            ref={sectionRef}
        >
            <div className="mx-auto w-full max-w-280">
                <div data-reveal="">
                    <SectionHeader title="Cozinha" />
                </div>

                <div className="flex flex-col">
                    {recipes.map((recipe, index) => (
                        <KitchenCard key={recipe.id} recipe={recipe} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};
