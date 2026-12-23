"use client";

import { gsap, ScrollTrigger } from "@/lib/gsap";
import Lenis from "lenis";
import { useEffect } from "react";

export const useSmoothScroll = () => {
    useEffect(() => {
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReducedMotion) return;

        const lenis = new Lenis({
            lerp: 0.09,
            smoothWheel: true,
            autoResize: true,
        });

        lenis.on("scroll", ScrollTrigger.update);

        const update = (time: number) => {
            lenis.raf(time * 1000);
        };

        gsap.ticker.add(update);
        gsap.ticker.lagSmoothing(500, 33);

        const handleAnchorClick = (event: MouseEvent) => {
            const target = event.target as HTMLElement | null;
            const link = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
            if (!link) return;

            const href = link.getAttribute("href");
            if (!href || href === "#") return;

            const section = document.querySelector(href);
            if (!section) return;

            event.preventDefault();
            lenis.scrollTo(section as HTMLElement, { offset: 0 });
        };

        document.addEventListener("click", handleAnchorClick);

        return () => {
            document.removeEventListener("click", handleAnchorClick);
            gsap.ticker.remove(update);
            lenis.destroy();
        };
    }, []);
};
