import { SectionHeader } from "@/components/ui/SectionHeader";
import { gsap, scheduleScrollRefresh, ScrollTrigger } from "@/lib/gsap";
import type { Chapter } from "@/types";
import { Check } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import styles from "./Chapters.module.css";

interface ChaptersProps {
    chapters: Chapter[];
}

export const Chapters = ({ chapters }: ChaptersProps) => {
    const sectionRef = useRef<HTMLElement>(null);

    useLayoutEffect(() => {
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
        <section className={styles.chapters_section} id="chapters" ref={sectionRef}>
            <div className={styles.section_inner}>
                <div className={styles.top_row} data-reveal="">
                    <SectionHeader title="Planos" />
                    <span className={styles.counter}>
                        {completedCount} de {chapters.length} concluídos
                    </span>
                </div>

                <ul className={styles.list}>
                    {chapters.map((chapter) => {
                        const isCompleted = chapter.status === "concluido";

                        return (
                            <li
                                key={chapter.id}
                                className={`${styles.item} ${isCompleted ? styles.item_done : ""}`}
                                data-reveal=""
                            >
                                <span
                                    className={`${styles.check} ${isCompleted ? styles.check_done : ""}`}
                                    aria-hidden="true"
                                >
                                    {isCompleted && <Check size={12} strokeWidth={2.5} />}
                                </span>

                                <span className={styles.title}>{chapter.title}</span>

                                <span className={styles.status}>{isCompleted ? "Concluído" : "Pendente"}</span>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
};
