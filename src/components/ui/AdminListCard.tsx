import styles from "@/styles/admin.module.css";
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
        <article className={styles.folio_row}>
            <div className={styles.folio_thumb_col}>
                {imageUrl ? (
                    <img src={imageUrl} alt={imageAlt || ""} className={styles.folio_image} loading="lazy" />
                ) : (
                    <div className={styles.folio_placeholder} aria-hidden="true">
                        <span>sem foto</span>
                    </div>
                )}
            </div>

            <div className={styles.folio_main}>
                {badge && <div className={styles.folio_tag}>{badge}</div>}
                <div className={styles.folio_content}>{children}</div>
            </div>

            <div className={styles.folio_actions}>
                <button type="button" className="btn btn-secondary btn-small" onClick={onEdit}>
                    <Pencil size={13} aria-hidden="true" />
                    Editar
                </button>
                <button
                    type="button"
                    className="btn btn-ghost btn-small btn-icon"
                    onClick={onDelete}
                    aria-label={`Excluir ${imageAlt || "item"}`}
                >
                    <Trash2 size={14} aria-hidden="true" />
                </button>
            </div>
        </article>
    );
};
