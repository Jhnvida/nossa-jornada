"use client";

import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { useChapters } from "@/hooks/supabase/useChapters";
import { useToast } from "@/hooks/ui/useToast";
import { cn } from "@/lib/utils";
import type { Chapter } from "@/types";
import { Check, ListChecks, Pencil, Plus, Trash2, X } from "lucide-react";
import { useState, type FormEvent } from "react";

type ChapterFilter = "todos" | "pendente" | "concluido";

export const ChaptersClient = () => {
    const { chapters, addChapter, updateChapter, removeChapter, loading, error } = useChapters();
    const { showToast } = useToast();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTitle, setNewTitle] = useState("");
    const [filter, setFilter] = useState<ChapterFilter>("todos");
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editingTitle, setEditingTitle] = useState("");
    const [deleteTarget, setDeleteTarget] = useState<Chapter | null>(null);

    const completedCount = chapters.filter((c) => c.status === "concluido").length;
    const pendingCount = chapters.length - completedCount;
    const progressPct = chapters.length > 0 ? Math.round((completedCount / chapters.length) * 100) : 0;

    const filteredChapters = chapters.filter((chapter) => {
        if (filter === "todos") return true;
        return chapter.status === filter;
    });

    function handleOpenNew() {
        setNewTitle("");
        setIsModalOpen(true);
    }

    function handleCloseModal() {
        setIsModalOpen(false);
        setNewTitle("");
    }

    async function handleAdd(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const trimmed = newTitle.trim();
        if (!trimmed) return;

        await addChapter({
            title: trimmed,
            status: "pendente",
            image_url: null,
            target_date: null,
        });

        handleCloseModal();
        showToast("Plano adicionado.");
    }

    async function handleToggleStatus(chapter: Chapter) {
        const nextStatus = chapter.status === "concluido" ? "pendente" : "concluido";
        await updateChapter(chapter.id, { status: nextStatus });
        showToast(nextStatus === "concluido" ? "Plano concluído." : "Plano marcado como pendente.");
    }

    function startEditing(chapter: Chapter) {
        setEditingId(chapter.id);
        setEditingTitle(chapter.title);
    }

    function cancelEditing() {
        setEditingId(null);
        setEditingTitle("");
    }

    async function handleSaveEdit(e: FormEvent<HTMLFormElement>, id: string) {
        e.preventDefault();
        const trimmed = editingTitle.trim();
        if (!trimmed) return;

        await updateChapter(id, { title: trimmed });
        cancelEditing();
        showToast("Plano atualizado.");
    }

    async function handleConfirmDelete() {
        if (!deleteTarget) return;
        await removeChapter(deleteTarget.id);
        setDeleteTarget(null);
        showToast("Plano excluído.");
    }

    return (
        <div className="flex w-full flex-col gap-6">
            <DashboardHeader
                title="Planos"
                subtitle="Gerencie os sonhos e planos compartilhados."
                actions={
                    <button
                        type="button"
                        className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-primary bg-primary px-4 text-[13.5px] font-medium leading-none text-on-primary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-primary-hover hover:not-disabled:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45"
                        onClick={handleOpenNew}
                    >
                        <Plus size={16} aria-hidden="true" />
                        Novo plano
                    </button>
                }
            />

            {error && (
                <div className="flex items-center gap-2.5 rounded-sm border border-[#fecaca] bg-danger-subtle px-3.5 py-3 text-[13px] font-medium text-danger">
                    {error}
                </div>
            )}

            {chapters.length > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-4.5" role="tablist" aria-label="Filtrar planos">
                        <button
                            type="button"
                            role="tab"
                            aria-selected={filter === "todos"}
                            className={cn(
                                "inline-flex cursor-pointer items-baseline gap-1.5 border-0 border-b-[1.5px] border-transparent bg-transparent py-1.5 text-[13.5px] font-medium text-text-muted transition-[color,border-color] duration-140 ease-out-smooth hover:text-text",
                                filter === "todos" && "border-b-text text-text",
                            )}
                            onClick={() => setFilter("todos")}
                        >
                            Todos <span className="text-xs tabular-nums text-text-muted">{chapters.length}</span>
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={filter === "pendente"}
                            className={cn(
                                "inline-flex cursor-pointer items-baseline gap-1.5 border-0 border-b-[1.5px] border-transparent bg-transparent py-1.5 text-[13.5px] font-medium text-text-muted transition-[color,border-color] duration-140 ease-out-smooth hover:text-text",
                                filter === "pendente" && "border-b-text text-text",
                            )}
                            onClick={() => setFilter("pendente")}
                        >
                            Pendentes <span className="text-xs tabular-nums text-text-muted">{pendingCount}</span>
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={filter === "concluido"}
                            className={cn(
                                "inline-flex cursor-pointer items-baseline gap-1.5 border-0 border-b-[1.5px] border-transparent bg-transparent py-1.5 text-[13.5px] font-medium text-text-muted transition-[color,border-color] duration-140 ease-out-smooth hover:text-text",
                                filter === "concluido" && "border-b-text text-text",
                            )}
                            onClick={() => setFilter("concluido")}
                        >
                            Concluídos <span className="text-xs tabular-nums text-text-muted">{completedCount}</span>
                        </button>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="whitespace-nowrap text-[13px] tabular-nums text-text-muted">
                            {completedCount} de {chapters.length} concluídos ({progressPct}%)
                        </span>
                        <div className="hidden h-0.75 w-27.5 rounded-full bg-border min-[560px]:block">
                            <div
                                className="h-full rounded-full bg-text transition-[width] duration-220 ease-out-smooth"
                                style={{ width: `${progressPct}%` }}
                            />
                        </div>
                    </div>
                </div>
            )}

            {loading && chapters.length === 0 ? null : chapters.length === 0 ? (
                <EmptyState
                    icon={<ListChecks size={20} />}
                    title="Nenhum plano cadastrado"
                    description="Adicione o primeiro plano ou sonho compartilhado da jornada."
                    action={
                        <button
                            type="button"
                            className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-primary bg-primary px-4 text-[13.5px] font-medium leading-none text-on-primary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-primary-hover hover:not-disabled:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45"
                            onClick={handleOpenNew}
                        >
                            <Plus size={16} aria-hidden="true" />
                            Novo plano
                        </button>
                    }
                />
            ) : filteredChapters.length === 0 ? (
                <EmptyState
                    icon={<ListChecks size={20} />}
                    title="Nenhum plano neste filtro"
                    description="Altere o filtro acima para visualizar os outros planos cadastrados."
                />
            ) : (
                <ul className="flex list-none flex-col border-t border-border">
                    {filteredChapters.map((chapter) => {
                        const isDone = chapter.status === "concluido";
                        const isEditing = editingId === chapter.id;

                        return (
                            <li key={chapter.id} className="flex items-center gap-3 border-b border-border py-3.5">
                                <button
                                    type="button"
                                    className={cn(
                                        "flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-border-strong bg-surface text-on-primary transition-[border-color,background-color] duration-140 ease-out-smooth hover:border-text",
                                        isDone && "border-text bg-text",
                                    )}
                                    onClick={() => handleToggleStatus(chapter)}
                                    disabled={loading}
                                    aria-label={
                                        isDone
                                            ? `Marcar “${chapter.title}” como pendente`
                                            : `Marcar “${chapter.title}” como concluído`
                                    }
                                    aria-pressed={isDone}
                                >
                                    {isDone && <Check size={13} strokeWidth={2.6} aria-hidden="true" />}
                                </button>

                                {isEditing ? (
                                    <form
                                        className="flex min-w-0 flex-1 items-center gap-2"
                                        onSubmit={(e) => handleSaveEdit(e, chapter.id)}
                                    >
                                        <input
                                            type="text"
                                            className="w-full rounded-sm border border-border bg-surface px-3 py-2.25 text-sm leading-normal text-text transition-colors duration-140 ease-out-smooth placeholder:text-text-muted hover:not-disabled:border-border-strong focus:border-text focus:outline-none disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-text-muted"
                                            value={editingTitle}
                                            onChange={(e) => setEditingTitle(e.target.value)}
                                            aria-label="Editar título do plano"
                                            autoFocus
                                        />
                                        <button
                                            type="submit"
                                            className="inline-flex h-7.5 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-primary bg-primary px-3 text-[12.5px] font-medium leading-none text-on-primary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-primary-hover hover:not-disabled:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45"
                                            disabled={loading || !editingTitle.trim()}
                                        >
                                            Salvar
                                        </button>
                                        <button
                                            type="button"
                                            className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-transparent bg-transparent p-0 text-[12.5px] font-medium leading-none text-text-secondary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:bg-surface-subtle hover:not-disabled:text-text disabled:cursor-not-allowed disabled:opacity-45"
                                            onClick={cancelEditing}
                                            aria-label="Cancelar edição"
                                        >
                                            <X size={15} aria-hidden="true" />
                                        </button>
                                    </form>
                                ) : (
                                    <>
                                        <span
                                            className={cn(
                                                "min-w-0 flex-1 text-[15px] font-normal leading-[1.4] text-text",
                                                isDone && "text-text-muted line-through",
                                            )}
                                        >
                                            {chapter.title}
                                        </span>

                                        <span
                                            className={cn(
                                                "inline-flex items-center whitespace-nowrap text-xs font-medium leading-none",
                                                isDone ? "text-text" : "text-text-muted",
                                            )}
                                        >
                                            {isDone ? "Concluído" : "Pendente"}
                                        </span>

                                        <div className="flex items-center gap-1">
                                            <button
                                                type="button"
                                                className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-transparent bg-transparent p-0 text-[12.5px] font-medium leading-none text-text-secondary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:bg-surface-subtle hover:not-disabled:text-text disabled:cursor-not-allowed disabled:opacity-45"
                                                onClick={() => startEditing(chapter)}
                                                aria-label={`Editar “${chapter.title}”`}
                                            >
                                                <Pencil size={14} aria-hidden="true" />
                                            </button>
                                            <button
                                                type="button"
                                                className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-transparent bg-transparent p-0 text-[12.5px] font-medium leading-none text-text-secondary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:bg-surface-subtle hover:not-disabled:text-text disabled:cursor-not-allowed disabled:opacity-45"
                                                onClick={() => setDeleteTarget(chapter)}
                                                aria-label={`Excluir “${chapter.title}”`}
                                            >
                                                <Trash2 size={14} aria-hidden="true" />
                                            </button>
                                        </div>
                                    </>
                                )}
                            </li>
                        );
                    })}
                </ul>
            )}

            <Modal
                open={isModalOpen}
                onClose={handleCloseModal}
                title="Novo plano"
                subtitle="Adicione um plano ou objetivo para a lista."
                size="sm"
            >
                <form className="flex flex-col gap-4" onSubmit={handleAdd}>
                    <div className="flex min-w-0 flex-col gap-1.5">
                        <label
                            className="mb-1.5 inline-block text-[13px] font-medium text-text"
                            htmlFor="new-chapter-title"
                        >
                            Título do plano
                        </label>
                        <input
                            id="new-chapter-title"
                            name="title"
                            type="text"
                            className="w-full rounded-sm border border-border bg-surface px-3 py-2.25 text-sm leading-normal text-text transition-colors duration-140 ease-out-smooth placeholder:text-text-muted hover:not-disabled:border-border-strong focus:border-text focus:outline-none disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-text-muted"
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            placeholder="Ex: Viagem para a Serra Gaúcha…"
                            disabled={loading}
                            autoFocus
                            required
                        />
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <button
                            type="submit"
                            className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-primary bg-primary px-4 text-[13.5px] font-medium leading-none text-on-primary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-primary-hover hover:not-disabled:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45"
                            disabled={loading || !newTitle.trim()}
                        >
                            {loading ? "Salvando…" : "Salvar plano"}
                        </button>
                        <button
                            type="button"
                            className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-border bg-surface px-4 text-[13.5px] font-medium leading-none text-text transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-border-strong hover:not-disabled:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-45"
                            onClick={handleCloseModal}
                            disabled={loading}
                        >
                            Cancelar
                        </button>
                    </div>
                </form>
            </Modal>

            <ConfirmDialog
                open={Boolean(deleteTarget)}
                title="Excluir plano"
                description={`Tem certeza que deseja excluir “${deleteTarget?.title || ""}”? Essa ação não pode ser desfeita.`}
                loading={loading}
                onConfirm={handleConfirmDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </div>
    );
};
