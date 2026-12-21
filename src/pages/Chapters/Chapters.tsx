import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { useChapters } from "@/hooks/useChapters";
import { useToast } from "@/hooks/useToast";
import adminStyles from "@/styles/admin.module.css";
import type { Chapter } from "@/types";
import { Check, ListChecks, Pencil, Plus, Trash2, X } from "lucide-react";
import { useState, type SubmitEvent } from "react";
import styles from "./Chapters.module.css";

type ChapterFilter = "todos" | "pendente" | "concluido";

export const Chapters = () => {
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

    async function handleAdd(e: SubmitEvent) {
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

    async function handleSaveEdit(e: SubmitEvent, id: string) {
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
        <div className={adminStyles.container}>
            <DashboardHeader
                title="Planos"
                subtitle="Gerencie os sonhos e planos compartilhados."
                actions={
                    <button type="button" className="btn btn-primary" onClick={handleOpenNew}>
                        <Plus size={16} aria-hidden="true" />
                        Novo plano
                    </button>
                }
            />

            {error && <div className="alert-error">{error}</div>}

            {chapters.length > 0 && (
                <div className={adminStyles.toolbar}>
                    <div className={adminStyles.filter_group} role="tablist" aria-label="Filtrar planos">
                        <button
                            type="button"
                            role="tab"
                            aria-selected={filter === "todos"}
                            className={`${adminStyles.filter_tab} ${filter === "todos" ? adminStyles.filter_tab_active : ""}`}
                            onClick={() => setFilter("todos")}
                        >
                            Todos <span className={adminStyles.count_pill}>{chapters.length}</span>
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={filter === "pendente"}
                            className={`${adminStyles.filter_tab} ${filter === "pendente" ? adminStyles.filter_tab_active : ""}`}
                            onClick={() => setFilter("pendente")}
                        >
                            Pendentes <span className={adminStyles.count_pill}>{pendingCount}</span>
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={filter === "concluido"}
                            className={`${adminStyles.filter_tab} ${filter === "concluido" ? adminStyles.filter_tab_active : ""}`}
                            onClick={() => setFilter("concluido")}
                        >
                            Concluídos <span className={adminStyles.count_pill}>{completedCount}</span>
                        </button>
                    </div>

                    <div className={styles.progress_inline}>
                        <span className={styles.progress_text}>
                            {completedCount} de {chapters.length} concluídos ({progressPct}%)
                        </span>
                        <div className={styles.progress_track}>
                            <div className={styles.progress_fill} style={{ width: `${progressPct}%` }} />
                        </div>
                    </div>
                </div>
            )}

            {loading && chapters.length === 0 ? (
                <div className={styles.list_card}>
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className={`skeleton ${styles.skeleton_row}`} />
                    ))}
                </div>
            ) : chapters.length === 0 ? (
                <EmptyState
                    icon={<ListChecks size={20} />}
                    title="Nenhum plano cadastrado"
                    description="Adicione o primeiro plano ou sonho compartilhado da jornada."
                    action={
                        <button type="button" className="btn btn-primary" onClick={handleOpenNew}>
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
                <ul className={styles.list_card}>
                    {filteredChapters.map((chapter) => {
                        const isDone = chapter.status === "concluido";
                        const isEditing = editingId === chapter.id;

                        return (
                            <li key={chapter.id} className={`${styles.row} ${isDone ? styles.row_done : ""}`}>
                                <button
                                    type="button"
                                    className={`${styles.check_btn} ${isDone ? styles.check_btn_done : ""}`}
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
                                    <form className={styles.edit_form} onSubmit={(e) => handleSaveEdit(e, chapter.id)}>
                                        <input
                                            type="text"
                                            className="form-input"
                                            value={editingTitle}
                                            onChange={(e) => setEditingTitle(e.target.value)}
                                            aria-label="Editar título do plano"
                                            autoFocus
                                        />
                                        <button
                                            type="submit"
                                            className="btn btn-primary btn-small"
                                            disabled={loading || !editingTitle.trim()}
                                        >
                                            Salvar
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-ghost btn-small btn-icon"
                                            onClick={cancelEditing}
                                            aria-label="Cancelar edição"
                                        >
                                            <X size={15} aria-hidden="true" />
                                        </button>
                                    </form>
                                ) : (
                                    <>
                                        <span className={styles.row_title}>{chapter.title}</span>

                                        <span className={`tag ${isDone ? "tag-accent" : ""}`}>
                                            {isDone ? "Concluído" : "Pendente"}
                                        </span>

                                        <div className={styles.row_actions}>
                                            <button
                                                type="button"
                                                className="btn btn-ghost btn-small btn-icon"
                                                onClick={() => startEditing(chapter)}
                                                aria-label={`Editar “${chapter.title}”`}
                                            >
                                                <Pencil size={14} aria-hidden="true" />
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-ghost btn-small btn-icon"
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
                <form className={adminStyles.form_stack} onSubmit={handleAdd}>
                    <div className={adminStyles.form_group}>
                        <label className="form-label" htmlFor="new-chapter-title">
                            Título do plano
                        </label>
                        <input
                            id="new-chapter-title"
                            name="title"
                            type="text"
                            className="form-input"
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            placeholder="Ex: Viagem para a Serra Gaúcha…"
                            disabled={loading}
                            autoFocus
                            required
                        />
                    </div>

                    <div className={adminStyles.form_actions}>
                        <button type="submit" className="btn btn-primary" disabled={loading || !newTitle.trim()}>
                            {loading ? "Salvando…" : "Salvar plano"}
                        </button>
                        <button
                            type="button"
                            className="btn btn-secondary"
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
