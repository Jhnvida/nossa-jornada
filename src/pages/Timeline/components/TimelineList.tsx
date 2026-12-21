import { AdminListCard } from "@/components/ui/AdminListCard";
import styles from "@/styles/admin.module.css";
import type { TimelineEvent } from "@/types";
import { formatDate } from "@/utils/formatDate";

interface TimelineListProps {
    events: TimelineEvent[];
    onEdit: (event: TimelineEvent) => void;
    onDelete: (event: TimelineEvent) => void;
}

export const TimelineList = ({ events, onEdit, onDelete }: TimelineListProps) => {
    return (
        <div className={styles.folio_list}>
            {events.map((event) => (
                <AdminListCard
                    key={event.id}
                    imageUrl={event.image_url}
                    imageAlt={event.title}
                    badge={event.is_milestone ? <span className="tag tag-accent">Marco especial</span> : undefined}
                    onEdit={() => onEdit(event)}
                    onDelete={() => onDelete(event)}
                >
                    <span className={styles.item_meta}>{formatDate(event.date)}</span>
                    <h3 className={styles.item_title}>{event.title}</h3>
                    {event.description && <p className={styles.item_description}>{event.description}</p>}
                </AdminListCard>
            ))}
        </div>
    );
};
