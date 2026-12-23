import { SmoothImage } from "@/components/ui/SmoothImage";
import { cn } from "@/lib/utils";
import type { TimelineEvent } from "@/types";
import { formatDate } from "@/utils/formatDate";

interface TimelineCardProps {
    event: TimelineEvent;
    index: number;
    featured?: boolean;
}

export const TimelineCard = ({ event, index, featured = false }: TimelineCardProps) => {
    if (featured) {
        return (
            <article className="flex w-full flex-col gap-5 py-5 md:gap-6 md:py-7" data-reveal="">
                {event.image_url && (
                    <div className="aspect-video w-full overflow-hidden bg-surface-subtle">
                        <SmoothImage src={event.image_url} alt={event.title} eager={index < 2} />
                    </div>
                )}

                <div className="flex max-w-170 flex-col gap-2">
                    <time className="text-[13px] tabular-nums text-text-muted" dateTime={event.date}>
                        {formatDate(event.date)}
                    </time>
                    <h3 className="font-heading text-[clamp(26px,3.4vw,36px)] font-medium leading-[1.15] tracking-tight text-balance text-text">
                        {event.title}
                    </h3>
                    {event.description && (
                        <p className="text-[15.5px] leading-[1.65] text-text-secondary">{event.description}</p>
                    )}
                </div>
            </article>
        );
    }

    const aspectClass = index % 3 === 1 ? "aspect-4/5" : "aspect-4/3";

    return (
        <article className="flex w-full flex-col gap-3.5" data-reveal="">
            {event.image_url && (
                <div className={cn("w-full overflow-hidden bg-surface-subtle", aspectClass)}>
                    <SmoothImage src={event.image_url} alt={event.title} eager={index < 2} />
                </div>
            )}

            <div className="flex flex-col gap-1.5">
                <time className="text-[13px] tabular-nums text-text-muted" dateTime={event.date}>
                    {formatDate(event.date)}
                </time>
                <h3 className="font-heading text-xl font-medium leading-tight tracking-[-0.02em] text-text">
                    {event.title}
                </h3>
                {event.description && (
                    <p className="max-w-[54ch] text-[14.5px] leading-[1.6] text-text-secondary">{event.description}</p>
                )}
            </div>
        </article>
    );
};
