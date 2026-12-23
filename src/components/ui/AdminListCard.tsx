import { Pencil, Trash2 } from "lucide-react";
import type { ReactNode } from "react";

interface AdminListCardProps {
    imageUrl?: string | null;
    imageAlt?: string;
    badge?: ReactNode;
    onEdit: () => void;
    onDelete: () => void;
    children: ReactNode;
}

export const AdminListCard = ({ imageUrl, imageAlt, badge, onEdit, onDelete, children }: AdminListCardProps) => {
    return (
        <article className="grid grid-cols-[84px_minmax(0,1fr)] items-start gap-x-4.5 gap-y-3.5 border-b border-border py-4.5 md:grid-cols-[112px_minmax(0,1fr)_auto] md:items-center md:gap-5">
            <div className="h-15.5 w-21 md:h-19 md:w-28">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={imageAlt || ""}
                        className="block h-full w-full bg-surface-subtle object-cover"
                        loading="lazy"
                    />
                ) : (
                    <div
                        className="flex h-full w-full items-center justify-center border border-border bg-surface text-[11px] text-text-muted"
                        aria-hidden="true"
                    >
                        <span>sem foto</span>
                    </div>
                )}
            </div>

            <div className="flex min-w-0 flex-col gap-1">
                {badge && <div className="mb-0.5">{badge}</div>}
                <div className="flex min-w-0 flex-col gap-0.75">{children}</div>
            </div>

            <div className="col-span-full flex items-center gap-1.5 md:col-auto">
                <button
                    type="button"
                    className="inline-flex h-7.5 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-border bg-surface px-3 text-[12.5px] font-medium leading-none text-text transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-border-strong hover:not-disabled:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-45"
                    onClick={onEdit}
                >
                    <Pencil size={13} aria-hidden="true" />
                    Editar
                </button>
                <button
                    type="button"
                    className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-transparent bg-transparent p-0 text-[12.5px] font-medium leading-none text-text-secondary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:bg-surface-subtle hover:not-disabled:text-text disabled:cursor-not-allowed disabled:opacity-45"
                    onClick={onDelete}
                    aria-label={`Excluir ${imageAlt || "item"}`}
                >
                    <Trash2 size={14} aria-hidden="true" />
                </button>
            </div>
        </article>
    );
};
