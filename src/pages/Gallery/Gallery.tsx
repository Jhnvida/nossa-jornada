import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { useGallery, type GalleryImage } from "@/hooks/useGallery";
import { useToast } from "@/hooks/useToast";
import adminStyles from "@/styles/admin.module.css";
import { Copy, Expand, Image as ImageIcon, Trash2, Upload } from "lucide-react";
import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import styles from "./Gallery.module.css";

export const Gallery = () => {
    const { images, loading, error, uploadImage, deleteImage } = useGallery();
    const { showToast } = useToast();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [isDragging, setIsDragging] = useState(false);
    const [previewImage, setPreviewImage] = useState<GalleryImage | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<GalleryImage | null>(null);

    async function handleFiles(fileList: FileList | null) {
        if (!fileList || fileList.length === 0) return;

        const validFiles = Array.from(fileList).filter((file) => file.type.startsWith("image/"));
        if (validFiles.length === 0) {
            showToast("Selecione apenas arquivos de imagem.", "error");
            return;
        }

        for (const file of validFiles) {
            await uploadImage(file);
        }

        showToast(
            validFiles.length === 1
                ? "Foto enviada para a galeria."
                : `${validFiles.length} fotos enviadas para a galeria.`,
        );
    }

    async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
        await handleFiles(event.target.files);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }

    function handleDragOver(e: DragEvent<HTMLDivElement>) {
        e.preventDefault();
        setIsDragging(true);
    }

    function handleDragLeave() {
        setIsDragging(false);
    }

    async function handleDrop(e: DragEvent<HTMLDivElement>) {
        e.preventDefault();
        setIsDragging(false);
        await handleFiles(e.dataTransfer.files);
    }

    async function handleCopyUrl(url: string) {
        try {
            await navigator.clipboard.writeText(url);
            showToast("Link da foto copiado.");
        } catch {
            showToast("Não foi possível copiar o link.", "error");
        }
    }

    async function handleConfirmDelete() {
        if (!deleteTarget) return;
        await deleteImage(deleteTarget.name);
        if (previewImage?.name === deleteTarget.name) {
            setPreviewImage(null);
        }
        setDeleteTarget(null);
        showToast("Foto excluída da galeria.");
    }

    return (
        <div className={adminStyles.container}>
            <DashboardHeader
                title="Galeria"
                subtitle={`${images.length} ${images.length === 1 ? "foto disponível" : "fotos disponíveis"} para momentos e receitas.`}
                actions={
                    <>
                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={loading}
                        >
                            <Upload size={16} aria-hidden="true" />
                            {loading ? "Enviando…" : "Enviar fotos"}
                        </button>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            accept="image/*"
                            multiple
                            className={styles.hidden_input}
                        />
                    </>
                }
            />

            {error && <div className="alert-error">{error}</div>}

            <div
                className={`${styles.dropzone} ${isDragging ? styles.dropzone_active : ""}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <Upload size={18} aria-hidden="true" />
                <span>Arraste e solte fotos aqui ou</span>
                <button
                    type="button"
                    className={styles.dropzone_link}
                    onClick={() => fileInputRef.current?.click()}
                    disabled={loading}
                >
                    escolha do dispositivo
                </button>
            </div>

            {loading && images.length === 0 ? (
                <div className={styles.grid}>
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className={`skeleton ${styles.skeleton_tile}`} />
                    ))}
                </div>
            ) : images.length === 0 ? (
                <EmptyState
                    icon={<ImageIcon size={20} />}
                    title="Galeria vazia"
                    description="Envie suas primeiras fotos para usá-las na linha do tempo e nas receitas."
                    action={
                        <button type="button" className="btn btn-primary" onClick={() => fileInputRef.current?.click()}>
                            <Upload size={16} aria-hidden="true" />
                            Enviar primeira foto
                        </button>
                    }
                />
            ) : (
                <div className={styles.grid}>
                    {images.map((image) => (
                        <div key={image.name} className={styles.image_card}>
                            <button
                                type="button"
                                className={styles.image_trigger}
                                onClick={() => setPreviewImage(image)}
                                aria-label="Ampliar foto"
                            >
                                <img src={image.url} alt="" className={styles.image} loading="lazy" />
                            </button>

                            <div className={styles.image_bar}>
                                <button
                                    type="button"
                                    className="btn btn-ghost btn-small btn-icon"
                                    onClick={() => setPreviewImage(image)}
                                    aria-label="Visualizar foto em tela cheia"
                                >
                                    <Expand size={14} aria-hidden="true" />
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-ghost btn-small btn-icon"
                                    onClick={() => handleCopyUrl(image.url)}
                                    aria-label="Copiar link da foto"
                                >
                                    <Copy size={14} aria-hidden="true" />
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-ghost btn-small btn-icon"
                                    onClick={() => setDeleteTarget(image)}
                                    disabled={loading}
                                    aria-label="Excluir foto"
                                    style={{ marginLeft: "auto" }}
                                >
                                    <Trash2 size={14} aria-hidden="true" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <Modal
                open={Boolean(previewImage)}
                onClose={() => setPreviewImage(null)}
                title="Visualizar foto"
                size="lg"
                footer={
                    previewImage && (
                        <>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => handleCopyUrl(previewImage.url)}
                            >
                                <Copy size={14} aria-hidden="true" />
                                Copiar link
                            </button>
                            <button
                                type="button"
                                className="btn btn-danger"
                                onClick={() => setDeleteTarget(previewImage)}
                            >
                                <Trash2 size={14} aria-hidden="true" />
                                Excluir
                            </button>
                        </>
                    )
                }
            >
                {previewImage && (
                    <div className={styles.lightbox}>
                        <img src={previewImage.url} alt="Visualização ampliada" className={styles.lightbox_img} />
                    </div>
                )}
            </Modal>

            <ConfirmDialog
                open={Boolean(deleteTarget)}
                title="Excluir foto"
                description="Tem certeza que deseja remover esta foto da galeria? Ela deixará de carregar em momentos ou receitas que a utilizam."
                loading={loading}
                onConfirm={handleConfirmDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </div>
    );
};
