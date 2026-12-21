import { X } from "lucide-react";
import { useEffect, useId, type ReactNode } from "react";
import styles from "./Modal.module.css";

interface ModalProps {
    open: boolean;
    onClose: () => void;
    title: string;
    subtitle?: string;
    size?: "sm" | "md" | "lg";
    footer?: ReactNode;
    children: ReactNode;
}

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
        <div className={styles.overlay} onClick={onClose} role="presentation">
            <div
                className={`${styles.dialog} ${styles[size]}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                onClick={(e) => e.stopPropagation()}
            >
                <div className={styles.header}>
                    <div className={styles.header_text}>
                        <h3 id={titleId} className={styles.title}>
                            {title}
                        </h3>
                        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
                    </div>

                    <button type="button" className={styles.close_btn} onClick={onClose} aria-label="Fechar janela">
                        <X size={18} aria-hidden="true" />
                    </button>
                </div>

                <div className={styles.body}>{children}</div>

                {footer && <div className={styles.footer}>{footer}</div>}
            </div>
        </div>
    );
};
