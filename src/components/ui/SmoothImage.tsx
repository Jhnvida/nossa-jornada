"use client";

import { useIsomorphicLayoutEffect } from "@/hooks/animation/useIsomorphicLayoutEffect";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

interface SmoothImageProps {
    src: string;
    alt: string;
    className?: string;
    eager?: boolean;
    parallax?: boolean;
}

export const SmoothImage = ({ src, alt, className = "", eager = false, parallax = true }: SmoothImageProps) => {
    const frameRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const imgRef = useRef<HTMLImageElement>(null);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const img = imgRef.current;
        if (img && img.complete && img.naturalWidth > 0) {
            setLoaded(true);
        }
    }, [src]);

    useIsomorphicLayoutEffect(() => {
        if (!parallax || !frameRef.current || !trackRef.current) return;

        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const ctx = gsap.context(() => {
                gsap.fromTo(
                    trackRef.current,
                    { yPercent: -6 },
                    {
                        yPercent: 6,
                        ease: "none",
                        scrollTrigger: {
                            trigger: frameRef.current,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: true,
                        },
                    },
                );
            }, frameRef);

            return () => ctx.revert();
        });

        return () => mm.revert();
    }, [parallax]);

    return (
        <div ref={frameRef} className="relative h-full w-full overflow-hidden">
            <div
                ref={trackRef}
                className={cn(
                    "h-full w-full",
                    parallax &&
                        "relative top-[-8%] h-[116%] will-change-transform motion-reduce:top-0 motion-reduce:h-full motion-reduce:will-change-auto",
                )}
            >
                <img
                    ref={imgRef}
                    src={src}
                    alt={alt}
                    className={cn(
                        "block h-full w-full object-cover transition-opacity duration-420 ease-out-smooth",
                        loaded ? "opacity-100" : "opacity-0",
                        className,
                    )}
                    loading={eager ? "eager" : "lazy"}
                    decoding="async"
                    onLoad={() => setLoaded(true)}
                    onError={() => setLoaded(true)}
                />
            </div>
        </div>
    );
};
