"use client";

import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { useEffect, useId, type ReactNode } from "react";

interface ModalProps {
    open: boolean;
    onClose: () => void;
    title: string;
    subtitle?: string;
    size?: "sm" | "md" | "lg";
    footer?: ReactNode;
    children: ReactNode;
}

const sizeClasses: Record<NonNullable<ModalProps["size"]>, string> = {
    sm: "max-w-105",
    md: "max-w-140",
    lg: "max-w-195",
};

export const Modal = ({ open, onClose, title, subtitle, size = "md", footer, children }: ModalProps) => {
    const titleId = useId();

    useEffect(() => {
        if (!open) return;

        function handleKeyDown(e: KeyboardEvent) {
            if (e.key === "Escape") {
                onClose();
            }
        }

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-1200 flex animate-modal-overlay items-center justify-center bg-[#0a0a0a]/40 p-5"
            onClick={onClose}
            role="presentation"
        >
            <div
                className={cn(
                    "flex max-h-[min(88vh,760px)] w-full animate-modal-content flex-col overflow-hidden rounded-md border border-border bg-surface",
                    sizeClasses[size],
                )}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-start justify-between gap-4 border-b border-border px-6 pt-5 pb-4">
                    <div className="flex min-w-0 flex-col gap-0.5">
                        <h3
                            id={titleId}
                            className="font-heading text-lg font-medium leading-tight tracking-[-0.02em] text-text"
                        >
                            {title}
                        </h3>
                        {subtitle && <p className="text-[13px] text-text-secondary">{subtitle}</p>}
                    </div>

                    <button
                        type="button"
                        className="flex h-7.5 w-7.5 shrink-0 cursor-pointer items-center justify-center rounded-sm border-0 bg-transparent text-text-muted transition-[color,background-color] duration-140 ease-out-smooth hover:bg-surface-subtle hover:text-text"
                        onClick={onClose}
                        aria-label="Fechar janela"
                    >
                        <X size={18} aria-hidden="true" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-5">{children}</div>

                {footer && (
                    <div className="flex items-center justify-end gap-2.5 border-t border-border bg-bg px-6 py-3.5">
                        {footer}
                    </div>
                )}
            </div>
        </div>
    );
};
