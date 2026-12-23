import { AdminListCard } from "@/components/ui/AdminListCard";
import type { TimelineEvent } from "@/types";
import { formatDate } from "@/utils/formatDate";

interface TimelineListProps {
    events: TimelineEvent[];
    onEdit: (event: TimelineEvent) => void;
    onDelete: (event: TimelineEvent) => void;
}

export const TimelineList = ({ events, onEdit, onDelete }: TimelineListProps) => {
    return (
        <div className="flex flex-col border-t border-border">
            {events.map((event) => (
                <AdminListCard
                    key={event.id}
                    imageUrl={event.image_url}
                    imageAlt={event.title}
                    badge={
                        event.is_milestone ? (
                            <span className="inline-flex items-center whitespace-nowrap text-xs font-medium leading-none text-text">
                                Marco especial
                            </span>
                        ) : undefined
                    }
                    onEdit={() => onEdit(event)}
                    onDelete={() => onDelete(event)}
                >
                    <span className="text-[12.5px] tabular-nums text-text-muted">{formatDate(event.date)}</span>
                    <h3 className="font-heading text-[17px] font-medium leading-tight tracking-[-0.015em] text-text">
                        {event.title}
                    </h3>
                    {event.description && (
                        <p className="mt-0.5 line-clamp-2 max-w-[60ch] text-[13.5px] leading-normal text-text-secondary">
                            {event.description}
                        </p>
                    )}
                </AdminListCard>
            ))}
        </div>
    );
};
