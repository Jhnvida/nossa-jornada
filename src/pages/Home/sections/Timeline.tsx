import { SectionHeader } from "@/components/ui/SectionHeader";
import { useEvents } from "@/hooks/useEvents";
import { TimelineCard } from "@/pages/Home/components/TimelineCard";
import type { TimelineEvent } from "@/types";
import { useMemo } from "react";
import styles from "./Timeline.module.css";

type TimelineSegment =
    | { type: "milestone"; event: TimelineEvent; startIndex: number }
    | { type: "group"; events: TimelineEvent[]; startIndex: number };

export const Timeline = () => {
    const { events } = useEvents();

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

    if (segments.length === 0) return null;

    return (
        <section className={styles.timeline_section} id="timeline">
            <div className={styles.section_inner}>
                <SectionHeader title="Momentos" />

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

                        const leftEvents = segment.events.filter((_, i) => i % 2 === 0);
                        const rightEvents = segment.events.filter((_, i) => i % 2 !== 0);

                        return (
                            <div key={`group-${segment.startIndex}`} className={styles.group_wrap}>
                                <div className={styles.mobile_list}>
                                    {segment.events.map((event, idx) => (
                                        <TimelineCard
                                            key={`mobile-${event.id}`}
                                            event={event}
                                            index={segment.startIndex + idx}
                                        />
                                    ))}
                                </div>

                                <div className={styles.desktop_masonry}>
                                    <div className={styles.column}>
                                        {leftEvents.map((event, idx) => (
                                            <TimelineCard
                                                key={`left-${event.id}`}
                                                event={event}
                                                index={segment.startIndex + idx * 2}
                                            />
                                        ))}
                                    </div>

                                    <div className={`${styles.column} ${styles.column_staggered}`}>
                                        {rightEvents.map((event, idx) => (
                                            <TimelineCard
                                                key={`right-${event.id}`}
                                                event={event}
                                                index={segment.startIndex + idx * 2 + 1}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
