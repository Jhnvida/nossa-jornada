import { ImageSelector } from "@/components/ui/ImageSelector";
import styles from "@/styles/admin.module.css";
import type { TimelineEvent } from "@/types";
import { useState, type SubmitEvent } from "react";

interface TimelineFormProps {
    data?: TimelineEvent | null;
    onSave: (event: Omit<TimelineEvent, "id" | "created_at">) => void;
    onCancel: () => void;
    loading?: boolean;
}

export const TimelineForm = ({ data, onSave, onCancel, loading }: TimelineFormProps) => {
    const [title, setTitle] = useState(data?.title || "");
    const [date, setDate] = useState(data?.date || "");
    const [description, setDescription] = useState(data?.description || "");
    const [imageUrl, setImageUrl] = useState(data?.image_url || "");
    const [isMilestone, setIsMilestone] = useState(data?.is_milestone || false);

    function handleSubmit(e: SubmitEvent) {
        e.preventDefault();
        onSave({
            title: title.trim(),
            date,
            description: description.trim() || null,
            image_url: imageUrl || null,
            is_milestone: isMilestone,
        });
    }

    return (
        <form className={styles.form_stack} onSubmit={handleSubmit}>
            <div className={styles.form_row}>
                <div className={styles.form_group}>
                    <label className="form-label" htmlFor="timeline-title">
                        Título
                    </label>
                    <input
                        className="form-input"
                        id="timeline-title"
                        name="title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Ex: O primeiro encontro…"
                        disabled={loading}
                        required
                    />
                </div>

                <div className={styles.form_group}>
                    <label className="form-label" htmlFor="timeline-date">
                        Data
                    </label>
                    <input
                        className="form-input"
                        id="timeline-date"
                        name="date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        disabled={loading}
                        required
                    />
                </div>
            </div>

            <div className={styles.form_group}>
                <label className="form-label" htmlFor="timeline-description">
                    Descrição (opcional)
                </label>
                <textarea
                    className="form-input"
                    id="timeline-description"
                    name="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Conte um pouco sobre esse momento…"
                    disabled={loading}
                />
            </div>

            <div className={styles.form_group}>
                <span className="form-label">Foto (opcional)</span>
                <ImageSelector value={imageUrl} onChange={setImageUrl} />
            </div>

            <label className={styles.checkbox_row} htmlFor="timeline-milestone">
                <input
                    id="timeline-milestone"
                    type="checkbox"
                    className={styles.checkbox_input}
                    checked={isMilestone}
                    onChange={(e) => setIsMilestone(e.target.checked)}
                    disabled={loading}
                />
                <span className={styles.checkbox_text}>
                    <span className={styles.checkbox_label}>Destacar como marco especial</span>
                    <span className={styles.checkbox_hint}>
                        Destaca este momento em largura total na linha do tempo.
                    </span>
                </span>
            </label>

            <div className={styles.form_actions}>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? "Salvando…" : data ? "Salvar alterações" : "Salvar momento"}
                </button>
                <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={loading}>
                    Cancelar
                </button>
            </div>
        </form>
    );
};
