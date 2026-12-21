import type { TimelineEvent } from "@/types";
import { formatDate } from "@/utils/formatDate";
import styles from "./TimelineCard.module.css";

interface TimelineCardProps {
    event: TimelineEvent;
    index: number;
    featured?: boolean;
}

export const TimelineCard = ({ event, index, featured = false }: TimelineCardProps) => {
    if (featured) {
        return (
            <article className={styles.featured}>
                {event.image_url && (
                    <div className={styles.featured_media}>
                        <img
                            src={event.image_url}
                            alt={event.title}
                            className={styles.image}
                            loading={index < 2 ? "eager" : "lazy"}
                            decoding="async"
                        />
                    </div>
                )}

                <div className={styles.featured_body}>
                    <time className={styles.date} dateTime={event.date}>
                        {formatDate(event.date)}
                    </time>
                    <h3 className={styles.featured_title}>{event.title}</h3>
                    {event.description && <p className={styles.featured_description}>{event.description}</p>}
                </div>
            </article>
        );
    }

    const aspectClass = index % 3 === 1 ? styles.media_tall : styles.media_wide;

    return (
        <article className={styles.entry}>
            {event.image_url && (
                <div className={`${styles.media} ${aspectClass}`}>
                    <img
                        src={event.image_url}
                        alt={event.title}
                        className={styles.image}
                        loading={index < 4 ? "eager" : "lazy"}
                        decoding="async"
                    />
                </div>
            )}

            <div className={styles.body}>
                <time className={styles.date} dateTime={event.date}>
                    {formatDate(event.date)}
                </time>
                <h3 className={styles.title}>{event.title}</h3>
                {event.description && <p className={styles.description}>{event.description}</p>}
            </div>
        </article>
    );
};
