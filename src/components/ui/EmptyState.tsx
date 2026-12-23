import type { ReactNode } from "react";

interface EmptyStateProps {
    icon: ReactNode;
    title: string;
    description: string;
    action?: ReactNode;
}

export const EmptyState = ({ icon, title, description, action }: EmptyStateProps) => {
    return (
        <div className="flex flex-col items-start justify-center border-y border-border py-11">
            <div className="mb-3 text-text-muted" aria-hidden="true">
                {icon}
            </div>

            <h3 className="mb-1 font-heading text-[17px] font-medium tracking-[-0.015em] text-text">{title}</h3>
            <p className="max-w-100 text-[13.5px] leading-[1.55] text-text-secondary">{description}</p>
            {action && <div className="mt-4.5">{action}</div>}
        </div>
    );
};
