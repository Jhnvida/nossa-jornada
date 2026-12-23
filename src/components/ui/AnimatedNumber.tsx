"use client";

import { gsap } from "@/lib/gsap";
import { useEffect, useRef } from "react";

interface AnimatedNumberProps {
    value: number;
    duration?: number;
    delay?: number;
    className?: string;
}

export const AnimatedNumber = ({ value, duration = 0.9, delay = 0, className }: AnimatedNumberProps) => {
    const spanRef = useRef<HTMLSpanElement>(null);
    const prevValueRef = useRef(0);

    useEffect(() => {
        const el = spanRef.current;
        if (!el) return;

        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReducedMotion || value === prevValueRef.current) {
            el.textContent = String(value);
            prevValueRef.current = value;
            return;
        }

        const start = prevValueRef.current;
        el.textContent = String(start);

        const counter = { current: start };
        const tween = gsap.to(counter, {
            current: value,
            duration,
            delay,
            ease: "power3.out",
            onUpdate: () => {
                el.textContent = String(Math.round(counter.current));
            },
            onComplete: () => {
                el.textContent = String(value);
                prevValueRef.current = value;
            },
        });

        return () => {
            tween.kill();
        };
    }, [value, duration, delay]);

    return (
        <span ref={spanRef} className={className}>
            0
        </span>
    );
};
