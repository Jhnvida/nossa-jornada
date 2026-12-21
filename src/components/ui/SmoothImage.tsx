import { gsap } from "@/lib/gsap";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "./SmoothImage.module.css";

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

    useLayoutEffect(() => {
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
        <div ref={frameRef} className={styles.frame}>
            <div ref={trackRef} className={`${styles.track} ${parallax ? styles.track_parallax : ""}`}>
                <img
                    ref={imgRef}
                    src={src}
                    alt={alt}
                    className={`${styles.img} ${loaded ? styles.loaded : ""} ${className}`}
                    loading={eager ? "eager" : "lazy"}
                    decoding="async"
                    onLoad={() => setLoaded(true)}
                    onError={() => setLoaded(true)}
                />
            </div>
        </div>
    );
};
