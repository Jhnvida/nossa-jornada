import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { useCallback, useState, type ReactNode } from "react";
import { ToastContext, type ToastMessage, type ToastType } from "./ToastContext";
import styles from "./ToastProvider.module.css";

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

            <div className={styles.viewport} role="region" aria-label="Notificações" aria-live="polite">
                {toasts.map((toast) => (
                    <div key={toast.id} className={`${styles.toast} ${styles[toast.type]}`} role="status">
                        <span className={styles.icon} aria-hidden="true">
                            {toast.type === "success" && <CheckCircle2 size={16} />}
                            {toast.type === "error" && <AlertCircle size={16} />}
                            {toast.type === "info" && <Info size={16} />}
                        </span>
                        <span className={styles.message}>{toast.message}</span>
                        <button
                            type="button"
                            className={styles.close}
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
