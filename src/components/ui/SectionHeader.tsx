interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    id?: string;
}

export const SectionHeader = ({ title, subtitle, id }: SectionHeaderProps) => {
    return (
        <header className="mb-10 flex w-full flex-col gap-1.5" id={id}>
            <h2 className="font-heading text-[clamp(24px,3.2vw,32px)] font-medium leading-[1.15] tracking-tight text-balance text-text">
                {title}
            </h2>
            {subtitle && <p className="max-w-130 text-[15px] leading-[1.6] text-text-secondary">{subtitle}</p>}
        </header>
    );
};
