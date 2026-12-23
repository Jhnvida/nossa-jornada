import type { ReactNode } from "react";

interface DashboardHeaderProps {
    title: string;
    subtitle: string;
    actions?: ReactNode;
}

export const DashboardHeader = ({ title, subtitle, actions }: DashboardHeaderProps) => {
    return (
        <header className="flex flex-col items-start gap-3.5 border-b border-border pb-5 md:flex-row md:items-end md:justify-between">
            <div className="flex min-w-0 flex-col gap-1">
                <h1 className="font-heading text-[clamp(24px,3vw,30px)] font-medium leading-[1.15] tracking-tight text-balance text-text">
                    {title}
                </h1>
                <p className="text-sm leading-normal text-text-secondary">{subtitle}</p>
            </div>
            {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
        </header>
    );
};
