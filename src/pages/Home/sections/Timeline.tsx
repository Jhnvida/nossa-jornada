import { SectionHeader } from "@/components/ui/SectionHeader";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { gsap, scheduleScrollRefresh, ScrollTrigger } from "@/lib/gsap";
import { TimelineCard } from "@/pages/Home/components/TimelineCard";
import type { TimelineEvent } from "@/types";
import { useLayoutEffect, useMemo, useRef } from "react";
import styles from "./Timeline.module.css";

type TimelineSegment =
    | { type: "milestone"; event: TimelineEvent; startIndex: number }
    | { type: "group"; events: TimelineEvent[]; startIndex: number };

interface TimelineProps {
    events: TimelineEvent[];
}

export const Timeline = ({ events }: TimelineProps) => {
    const isDesktop = useMediaQuery("(min-width: 768px)");
    const sectionRef = useRef<HTMLElement>(null);

    const segments = useMemo<TimelineSegment[]>(() => {
        if (!events || events.length === 0) return [];

        const result: TimelineSegment[] = [];
        let buffer: TimelineEvent[] = [];
        let bufferStart = 0;

        events.forEach((event, idx) => {
            if (event.is_milestone) {
                if (buffer.length > 0) {
                    result.push({ type: "group", events: buffer, startIndex: bufferStart });
                    buffer = [];
                }
                result.push({ type: "milestone", event, startIndex: idx });
            } else {
                if (buffer.length === 0) {
                    bufferStart = idx;
                }
                buffer.push(event);
            }
        });

        if (buffer.length > 0) {
            result.push({ type: "group", events: buffer, startIndex: bufferStart });
        }

        return result;
    }, [events]);

    useLayoutEffect(() => {
        if (segments.length === 0 || !sectionRef.current) return;

        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const ctx = gsap.context(() => {
                const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
                gsap.set(items, { y: 22, opacity: 0 });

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
    }, [segments, isDesktop]);

    if (segments.length === 0) return null;

    return (
        <section className={styles.timeline_section} id="timeline" ref={sectionRef}>
            <div className={styles.section_inner}>
                <div data-reveal="">
                    <SectionHeader title="Momentos" />
                </div>

                <div className={styles.flow}>
                    {segments.map((segment) => {
                        if (segment.type === "milestone") {
                            return (
                                <TimelineCard
                                    key={segment.event.id}
                                    event={segment.event}
                                    index={segment.startIndex}
                                    featured
                                />
                            );
                        }

                        if (!isDesktop) {
                            return (
                                <div key={`group-m-${segment.startIndex}`} className={styles.mobile_list}>
                                    {segment.events.map((event, idx) => (
                                        <TimelineCard key={event.id} event={event} index={segment.startIndex + idx} />
                                    ))}
                                </div>
                            );
                        }

                        const leftEvents = segment.events.filter((_, i) => i % 2 === 0);
                        const rightEvents = segment.events.filter((_, i) => i % 2 !== 0);

                        return (
                            <div key={`group-d-${segment.startIndex}`} className={styles.desktop_masonry}>
                                <div className={styles.column}>
                                    {leftEvents.map((event, idx) => (
                                        <TimelineCard
                                            key={event.id}
                                            event={event}
                                            index={segment.startIndex + idx * 2}
                                        />
                                    ))}
                                </div>

                                <div className={`${styles.column} ${styles.column_staggered}`}>
                                    {rightEvents.map((event, idx) => (
                                        <TimelineCard
                                            key={event.id}
                                            event={event}
                                            index={segment.startIndex + idx * 2 + 1}
                                        />
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
