"use client";

import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { useGallery, type GalleryImage } from "@/hooks/supabase/useGallery";
import { useToast } from "@/hooks/ui/useToast";
import { cn } from "@/lib/utils";
import { Copy, Expand, Image as ImageIcon, Trash2, Upload } from "lucide-react";
import { useRef, useState, type ChangeEvent, type DragEvent } from "react";

export const GalleryClient = () => {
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
        <div className="flex w-full flex-col gap-6">
            <DashboardHeader
                title="Galeria"
                subtitle={`${images.length} ${images.length === 1 ? "foto disponível" : "fotos disponíveis"} para momentos e receitas.`}
                actions={
                    <>
                        <button
                            type="button"
                            className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-primary bg-primary px-4 text-[13.5px] font-medium leading-none text-on-primary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-primary-hover hover:not-disabled:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45"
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
                            className="hidden"
                        />
                    </>
                }
            />

            {error && (
                <div className="flex items-center gap-2.5 rounded-sm border border-[#fecaca] bg-danger-subtle px-3.5 py-3 text-[13px] font-medium text-danger">
                    {error}
                </div>
            )}

            <div
                className={cn(
                    "flex flex-wrap items-center justify-center gap-1.5 rounded-sm border border-dashed border-border-strong bg-surface p-4.5 text-[13.5px] text-text-secondary transition-[border-color,background-color,color] duration-140 ease-out-smooth",
                    isDragging && "border-text bg-surface-subtle text-text",
                )}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <Upload size={18} aria-hidden="true" />
                <span>Arraste e solte fotos aqui ou</span>
                <button
                    type="button"
                    className="cursor-pointer border-0 bg-transparent font-medium text-text [font-size:inherit] underline underline-offset-[3px]"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={loading}
                >
                    escolha do dispositivo
                </button>
            </div>

            {loading && images.length === 0 ? null : images.length === 0 ? (
                <EmptyState
                    icon={<ImageIcon size={20} />}
                    title="Galeria vazia"
                    description="Envie suas primeiras fotos para usá-las na linha do tempo e nas receitas."
                    action={
                        <button
                            type="button"
                            className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-primary bg-primary px-4 text-[13.5px] font-medium leading-none text-on-primary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-primary-hover hover:not-disabled:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <Upload size={16} aria-hidden="true" />
                            Enviar primeira foto
                        </button>
                    }
                />
            ) : (
                <div className="grid grid-cols-[repeat(auto-fill,minmax(154px,1fr))] gap-3.5 md:grid-cols-[repeat(auto-fill,minmax(188px,1fr))]">
                    {images.map((image) => (
                        <div key={image.name} className="flex flex-col border border-border bg-surface">
                            <button
                                type="button"
                                className="group block aspect-square w-full cursor-pointer overflow-hidden border-0 bg-surface-subtle p-0"
                                onClick={() => setPreviewImage(image)}
                                aria-label="Ampliar foto"
                            >
                                <img
                                    src={image.url}
                                    alt=""
                                    className="block h-full w-full object-cover transition-opacity duration-140 ease-out-smooth group-hover:opacity-88"
                                    loading="lazy"
                                />
                            </button>

                            <div className="flex items-center gap-0.5 border-t border-border px-2 py-1.5">
                                <button
                                    type="button"
                                    className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-transparent bg-transparent p-0 text-[12.5px] font-medium leading-none text-text-secondary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:bg-surface-subtle hover:not-disabled:text-text disabled:cursor-not-allowed disabled:opacity-45"
                                    onClick={() => setPreviewImage(image)}
                                    aria-label="Visualizar foto em tela cheia"
                                >
                                    <Expand size={14} aria-hidden="true" />
                                </button>
                                <button
                                    type="button"
                                    className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-transparent bg-transparent p-0 text-[12.5px] font-medium leading-none text-text-secondary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:bg-surface-subtle hover:not-disabled:text-text disabled:cursor-not-allowed disabled:opacity-45"
                                    onClick={() => handleCopyUrl(image.url)}
                                    aria-label="Copiar link da foto"
                                >
                                    <Copy size={14} aria-hidden="true" />
                                </button>
                                <button
                                    type="button"
                                    className="ml-auto inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-transparent bg-transparent p-0 text-[12.5px] font-medium leading-none text-text-secondary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:bg-surface-subtle hover:not-disabled:text-text disabled:cursor-not-allowed disabled:opacity-45"
                                    onClick={() => setDeleteTarget(image)}
                                    disabled={loading}
                                    aria-label="Excluir foto"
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
                                className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-border bg-surface px-4 text-[13.5px] font-medium leading-none text-text transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-border-strong hover:not-disabled:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-45"
                                onClick={() => handleCopyUrl(previewImage.url)}
                            >
                                <Copy size={14} aria-hidden="true" />
                                Copiar link
                            </button>
                            <button
                                type="button"
                                className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-[#fecaca] bg-danger-subtle px-4 text-[13.5px] font-medium leading-none text-danger transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-danger hover:not-disabled:bg-danger hover:not-disabled:text-on-primary disabled:cursor-not-allowed disabled:opacity-45"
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
                    <div className="flex items-center justify-center overflow-hidden bg-text">
                        <img
                            src={previewImage.url}
                            alt="Visualização ampliada"
                            className="block max-h-[62vh] max-w-full object-contain"
                        />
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
