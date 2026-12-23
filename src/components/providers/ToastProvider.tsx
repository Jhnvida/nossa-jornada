"use client";

import { cn } from "@/lib/utils";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { useCallback, useState, type ReactNode } from "react";
import { ToastContext, type ToastMessage, type ToastType } from "./ToastContext";

export const ToastProvider = ({ children }: { children: ReactNode }) => {
    const [toasts, setToasts] = useState<ToastMessage[]>([]);

    const dismiss = useCallback((id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    const showToast = useCallback(
        (message: string, type: ToastType = "success") => {
            const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
            setToasts((prev) => [...prev, { id, message, type }]);

            window.setTimeout(() => {
                dismiss(id);
            }, 3800);
        },
        [dismiss],
    );

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}

            <div
                className="pointer-events-none fixed right-5 bottom-5 z-1500 flex w-[calc(100vw-40px)] max-w-85 flex-col gap-2"
                role="region"
                aria-label="Notificações"
                aria-live="polite"
            >
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        className={cn(
                            "pointer-events-auto flex animate-toast-in items-center gap-2.5 rounded-sm border bg-surface px-3.5 py-3 text-[13px] font-medium leading-[1.4] text-text",
                            toast.type === "error" ? "border-[#fecaca]" : "border-border",
                        )}
                        role="status"
                    >
                        <span
                            className={cn(
                                "flex shrink-0 items-center",
                                toast.type === "success" && "text-success",
                                toast.type === "error" && "text-danger",
                                toast.type === "info" && "text-text",
                            )}
                            aria-hidden="true"
                        >
                            {toast.type === "success" && <CheckCircle2 size={16} />}
                            {toast.type === "error" && <AlertCircle size={16} />}
                            {toast.type === "info" && <Info size={16} />}
                        </span>
                        <span className="min-w-0 flex-1">{toast.message}</span>
                        <button
                            type="button"
                            className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center border-0 bg-transparent text-text-muted transition-colors duration-140 ease-out-smooth hover:text-text"
                            onClick={() => dismiss(toast.id)}
                            aria-label="Fechar notificação"
                        >
                            <X size={14} aria-hidden="true" />
                        </button>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
};
