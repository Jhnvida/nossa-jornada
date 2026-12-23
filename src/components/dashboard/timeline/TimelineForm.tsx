"use client";

import { ImageSelector } from "@/components/ui/ImageSelector";
import type { TimelineEvent } from "@/types";
import { useState, type FormEvent } from "react";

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

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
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
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-3.5 min-[560px]:grid-cols-2">
                <div className="flex min-w-0 flex-col gap-1.5">
                    <label className="mb-1.5 inline-block text-[13px] font-medium text-text" htmlFor="timeline-title">
                        Título
                    </label>
                    <input
                        className="w-full rounded-sm border border-border bg-surface px-3 py-2.25 text-sm leading-normal text-text transition-colors duration-140 ease-out-smooth placeholder:text-text-muted hover:not-disabled:border-border-strong focus:border-text focus:outline-none disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-text-muted"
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

                <div className="flex min-w-0 flex-col gap-1.5">
                    <label className="mb-1.5 inline-block text-[13px] font-medium text-text" htmlFor="timeline-date">
                        Data
                    </label>
                    <input
                        className="w-full rounded-sm border border-border bg-surface px-3 py-2.25 text-sm leading-normal text-text transition-colors duration-140 ease-out-smooth placeholder:text-text-muted hover:not-disabled:border-border-strong focus:border-text focus:outline-none disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-text-muted"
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

            <div className="flex min-w-0 flex-col gap-1.5">
                <label className="mb-1.5 inline-block text-[13px] font-medium text-text" htmlFor="timeline-description">
                    Descrição (opcional)
                </label>
                <textarea
                    className="min-h-23 w-full resize-y rounded-sm border border-border bg-surface px-3 py-2.25 text-sm leading-normal text-text transition-colors duration-140 ease-out-smooth placeholder:text-text-muted hover:not-disabled:border-border-strong focus:border-text focus:outline-none disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-text-muted"
                    id="timeline-description"
                    name="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Conte um pouco sobre esse momento…"
                    disabled={loading}
                />
            </div>

            <div className="flex min-w-0 flex-col gap-1.5">
                <span className="mb-1.5 inline-block text-[13px] font-medium text-text">Foto (opcional)</span>
                <ImageSelector value={imageUrl} onChange={setImageUrl} />
            </div>

            <label
                className="flex cursor-pointer items-start gap-2.5 rounded-sm border border-border bg-bg px-3.5 py-3 transition-colors duration-140 ease-out-smooth hover:border-border-strong"
                htmlFor="timeline-milestone"
            >
                <input
                    id="timeline-milestone"
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-text"
                    checked={isMilestone}
                    onChange={(e) => setIsMilestone(e.target.checked)}
                    disabled={loading}
                />
                <span className="flex flex-col gap-0.5">
                    <span className="text-[13.5px] font-medium text-text">Destacar como marco especial</span>
                    <span className="text-[12.5px] text-text-secondary">
                        Destaca este momento em largura total na linha do tempo.
                    </span>
                </span>
            </label>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                    type="submit"
                    className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-primary bg-primary px-4 text-[13.5px] font-medium leading-none text-on-primary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-primary-hover hover:not-disabled:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45"
                    disabled={loading}
                >
                    {loading ? "Salvando…" : data ? "Salvar alterações" : "Salvar momento"}
                </button>
                <button
                    type="button"
                    className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-border bg-surface px-4 text-[13.5px] font-medium leading-none text-text transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-border-strong hover:not-disabled:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-45"
                    onClick={onCancel}
                    disabled={loading}
                >
                    Cancelar
                </button>
            </div>
        </form>
    );
};
