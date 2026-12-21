import { useGallery } from "@/hooks/useGallery";
import { Check, Image as ImageIcon, Upload, X } from "lucide-react";
import { useRef, useState, type ChangeEvent } from "react";
import styles from "./ImageSelector.module.css";
import { Modal } from "./Modal";

interface ImageSelectorProps {
    value: string;
    onChange: (url: string) => void;
}

export const ImageSelector = ({ value, onChange }: ImageSelectorProps) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { images, loading, uploadImage } = useGallery(isModalOpen);
    const [tempSelected, setTempSelected] = useState<string>(value);
    const fileInputRef = useRef<HTMLInputElement>(null);

    function handleOpen() {
        setTempSelected(value);
        setIsModalOpen(true);
    }

    function handleConfirm() {
        onChange(tempSelected);
        setIsModalOpen(false);
    }

    function handleRemove() {
        onChange("");
        setTempSelected("");
    }

    async function handleQuickUpload(e: ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;

        await uploadImage(file);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }

    return (
        <div className={styles.selector_container}>
            {value ? (
                <div className={styles.preview_row}>
                    <div className={styles.selected_preview}>
                        <img src={value} alt="Imagem selecionada" />
                        <button
                            type="button"
                            className={styles.remove_preview_btn}
                            onClick={handleRemove}
                            aria-label="Remover imagem"
                        >
                            <X size={14} aria-hidden="true" />
                        </button>
                    </div>

                    <div className={styles.preview_actions}>
                        <button type="button" className="btn btn-secondary btn-small" onClick={handleOpen}>
                            <ImageIcon size={14} aria-hidden="true" />
                            Trocar foto
                        </button>
                        <button type="button" className="btn btn-ghost btn-small" onClick={handleRemove}>
                            Remover
                        </button>
                    </div>
                </div>
            ) : (
                <button type="button" className={styles.empty_trigger} onClick={handleOpen}>
                    <ImageIcon size={18} aria-hidden="true" />
                    <span>Escolher foto da galeria</span>
                </button>
            )}

            <Modal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Escolher imagem"
                subtitle="Selecione uma foto da galeria ou envie uma nova."
                size="lg"
                footer={
                    <>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={loading}
                            style={{ marginRight: "auto" }}
                        >
                            <Upload size={15} aria-hidden="true" />
                            {loading ? "Enviando…" : "Enviar nova"}
                        </button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleQuickUpload}
                            className={styles.hidden_input}
                        />
                        <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>
                            Cancelar
                        </button>
                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={handleConfirm}
                            disabled={!tempSelected}
                        >
                            Usar foto
                        </button>
                    </>
                }
            >
                {loading && images.length === 0 ? (
                    <div className={styles.grid}>
                        {Array.from({ length: 8 }).map((_, idx) => (
                            <div key={idx} className={`skeleton ${styles.skeleton_tile}`} />
                        ))}
                    </div>
                ) : images.length === 0 ? (
                    <div className={styles.empty_state}>
                        <p>Nenhuma imagem na galeria ainda.</p>
                        <p className={styles.empty_hint}>
                            Use o botão “Enviar nova” abaixo para adicionar a primeira foto.
                        </p>
                    </div>
                ) : (
                    <div className={styles.grid}>
                        {images.map((img) => {
                            const isSelected = tempSelected === img.url;
                            return (
                                <button
                                    type="button"
                                    key={img.name}
                                    className={`${styles.image_item} ${isSelected ? styles.image_item_selected : ""}`}
                                    onClick={() => setTempSelected(img.url)}
                                    aria-pressed={isSelected}
                                    aria-label={`Selecionar foto ${img.name}`}
                                >
                                    <img src={img.url} alt="" className={styles.image} loading="lazy" />
                                    {isSelected && (
                                        <span className={styles.selected_badge} aria-hidden="true">
                                            <Check size={13} />
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                )}
            </Modal>
        </div>
    );
};
