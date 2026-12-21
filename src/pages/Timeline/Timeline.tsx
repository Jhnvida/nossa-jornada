import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { useEvents } from "@/hooks/useEvents";
import { useToast } from "@/hooks/useToast";
import styles from "@/styles/admin.module.css";
import type { TimelineEvent } from "@/types";
import { History, Plus } from "lucide-react";
import { useState } from "react";
import { TimelineForm } from "./components/TimelineForm";
import { TimelineList } from "./components/TimelineList";

type TimelineFilter = "todos" | "marcos";

export const Timeline = () => {
    const { events, addEvent, updateEvent, removeEvent, loading, error } = useEvents();
    const { showToast } = useToast();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<TimelineEvent | null>(null);
    const [filter, setFilter] = useState<TimelineFilter>("todos");

    const milestonesCount = events.filter((e) => e.is_milestone).length;
    const filteredEvents = filter === "marcos" ? events.filter((e) => e.is_milestone) : events;

    function handleOpenNew() {
        setSelectedEvent(null);
        setIsModalOpen(true);
    }

    function handleEdit(event: TimelineEvent) {
        setSelectedEvent(event);
        setIsModalOpen(true);
    }

    function handleCloseModal() {
        setIsModalOpen(false);
        setSelectedEvent(null);
    }

    async function handleSave(data: Omit<TimelineEvent, "id" | "created_at">) {
        if (selectedEvent) {
            await updateEvent(selectedEvent.id, data);
            showToast("Momento atualizado.");
        } else {
            await addEvent(data);
            showToast("Momento adicionado à linha do tempo.");
        }

        handleCloseModal();
    }

    async function handleConfirmDelete() {
        if (!deleteTarget) return;
        await removeEvent(deleteTarget.id);
        setDeleteTarget(null);
        showToast("Momento excluído.");
    }

    return (
        <div className={styles.container}>
            <DashboardHeader
                title="Linha do Tempo"
                subtitle="Registre e organize os momentos marcantes da história."
                actions={
                    <button type="button" className="btn btn-primary" onClick={handleOpenNew}>
                        <Plus size={16} aria-hidden="true" />
                        Novo momento
                    </button>
                }
            />

            {error && <div className="alert-error">{error}</div>}

            {events.length > 0 && (
                <div className={styles.toolbar}>
                    <div className={styles.filter_group} role="tablist" aria-label="Filtrar momentos">
                        <button
                            type="button"
                            role="tab"
                            aria-selected={filter === "todos"}
                            className={`${styles.filter_tab} ${filter === "todos" ? styles.filter_tab_active : ""}`}
                            onClick={() => setFilter("todos")}
                        >
                            Todos <span className={styles.count_pill}>{events.length}</span>
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={filter === "marcos"}
                            className={`${styles.filter_tab} ${filter === "marcos" ? styles.filter_tab_active : ""}`}
                            onClick={() => setFilter("marcos")}
                        >
                            Marcos <span className={styles.count_pill}>{milestonesCount}</span>
                        </button>
                    </div>
                </div>
            )}

            {loading && events.length === 0 ? (
                <div>
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className={`skeleton ${styles.skeleton_row}`} />
                    ))}
                </div>
            ) : events.length === 0 ? (
                <EmptyState
                    icon={<History size={20} />}
                    title="Nenhum momento registrado"
                    description="Comece adicionando o primeiro encontro, viagem ou data especial."
                    action={
                        <button type="button" className="btn btn-primary" onClick={handleOpenNew}>
                            <Plus size={16} aria-hidden="true" />
                            Novo momento
                        </button>
                    }
                />
            ) : filteredEvents.length === 0 ? (
                <EmptyState
                    icon={<History size={20} />}
                    title="Nenhum marco encontrado"
                    description="Edite um momento e marque a opção de marco especial para destacá-lo aqui."
                />
            ) : (
                <TimelineList events={filteredEvents} onEdit={handleEdit} onDelete={setDeleteTarget} />
            )}

            <Modal
                open={isModalOpen}
                onClose={handleCloseModal}
                title={selectedEvent ? "Editar momento" : "Novo momento"}
                subtitle="Preencha os detalhes que aparecerão na linha do tempo."
            >
                <TimelineForm
                    key={selectedEvent?.id || "new"}
                    data={selectedEvent}
                    onSave={handleSave}
                    onCancel={handleCloseModal}
                    loading={loading}
                />
            </Modal>

            <ConfirmDialog
                open={Boolean(deleteTarget)}
                title="Excluir momento"
                description={`Tem certeza que deseja excluir “${deleteTarget?.title || ""}”? Essa ação não pode ser desfeita.`}
                loading={loading}
                onConfirm={handleConfirmDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </div>
    );
};
