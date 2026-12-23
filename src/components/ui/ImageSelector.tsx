"use client";

import { useGallery } from "@/hooks/supabase/useGallery";
import { cn } from "@/lib/utils";
import { Check, Image as ImageIcon, Upload, X } from "lucide-react";
import { useRef, useState, type ChangeEvent } from "react";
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
        <div className="flex flex-col gap-2.5">
            {value ? (
                <div className="flex items-center gap-3.5">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden border border-border bg-surface-subtle">
                        <img src={value} alt="Imagem selecionada" className="block h-full w-full object-cover" />
                        <button
                            type="button"
                            className="absolute top-1 right-1 flex h-5.5 w-5.5 cursor-pointer items-center justify-center rounded-[4px] border-0 bg-[#0a0a0a]/70 text-on-primary transition-colors duration-140 ease-out-smooth hover:bg-text"
                            onClick={handleRemove}
                            aria-label="Remover imagem"
                        >
                            <X size={14} aria-hidden="true" />
                        </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <button
                            type="button"
                            className="inline-flex h-7.5 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-border bg-surface px-3 text-[12.5px] font-medium leading-none text-text transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-border-strong hover:not-disabled:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-45"
                            onClick={handleOpen}
                        >
                            <ImageIcon size={14} aria-hidden="true" />
                            Trocar foto
                        </button>
                        <button
                            type="button"
                            className="inline-flex h-7.5 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-transparent bg-transparent px-3 text-[12.5px] font-medium leading-none text-text-secondary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:bg-surface-subtle hover:not-disabled:text-text disabled:cursor-not-allowed disabled:opacity-45"
                            onClick={handleRemove}
                        >
                            Remover
                        </button>
                    </div>
                </div>
            ) : (
                <button
                    type="button"
                    className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-sm border border-dashed border-border-strong bg-bg px-4 py-4.5 text-[13px] font-medium text-text-secondary transition-[border-color,color,background-color] duration-140 ease-out-smooth hover:border-text hover:bg-surface-subtle hover:text-text"
                    onClick={handleOpen}
                >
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
                            className="mr-auto inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-border bg-surface px-4 text-[13.5px] font-medium leading-none text-text transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-border-strong hover:not-disabled:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-45"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={loading}
                        >
                            <Upload size={15} aria-hidden="true" />
                            {loading ? "Enviando…" : "Enviar nova"}
                        </button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleQuickUpload}
                            className="hidden"
                        />
                        <button
                            type="button"
                            className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-border bg-surface px-4 text-[13.5px] font-medium leading-none text-text transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-border-strong hover:not-disabled:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-45"
                            onClick={() => setIsModalOpen(false)}
                        >
                            Cancelar
                        </button>
                        <button
                            type="button"
                            className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-primary bg-primary px-4 text-[13.5px] font-medium leading-none text-on-primary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-primary-hover hover:not-disabled:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45"
                            onClick={handleConfirm}
                            disabled={!tempSelected}
                        >
                            Usar foto
                        </button>
                    </>
                }
            >
                {loading && images.length === 0 ? (
                    <div className="flex flex-col items-center gap-1.5 px-5 py-11 text-center text-sm font-medium text-text">
                        <p>Carregando galeria…</p>
                    </div>
                ) : images.length === 0 ? (
                    <div className="flex flex-col items-center gap-1.5 px-5 py-11 text-center text-sm font-medium text-text">
                        <p>Nenhuma imagem na galeria ainda.</p>
                        <p className="text-[13px] font-normal text-text-secondary">
                            Use o botão “Enviar nova” abaixo para adicionar a primeira foto.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-[repeat(auto-fill,minmax(118px,1fr))] gap-2.5 md:grid-cols-[repeat(auto-fill,minmax(136px,1fr))]">
                        {images.map((img) => {
                            const isSelected = tempSelected === img.url;
                            return (
                                <button
                                    type="button"
                                    key={img.name}
                                    className={cn(
                                        "relative aspect-square w-full cursor-pointer overflow-hidden border-2 border-transparent bg-surface-subtle p-0 transition-colors duration-140 ease-out-smooth hover:border-border-strong",
                                        isSelected && "border-text hover:border-text",
                                    )}
                                    onClick={() => setTempSelected(img.url)}
                                    aria-pressed={isSelected}
                                    aria-label={`Selecionar foto ${img.name}`}
                                >
                                    <img
                                        src={img.url}
                                        alt=""
                                        className="block h-full w-full object-cover"
                                        loading="lazy"
                                    />
                                    {isSelected && (
                                        <span
                                            className="absolute top-1.5 right-1.5 flex h-5.5 w-5.5 items-center justify-center bg-text text-on-primary"
                                            aria-hidden="true"
                                        >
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
