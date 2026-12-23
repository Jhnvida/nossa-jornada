"use client";

import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { useEvents } from "@/hooks/supabase/useEvents";
import { useToast } from "@/hooks/ui/useToast";
import { cn } from "@/lib/utils";
import type { TimelineEvent } from "@/types";
import { History, Plus } from "lucide-react";
import { useState } from "react";
import { TimelineForm } from "./TimelineForm";
import { TimelineList } from "./TimelineList";

type TimelineFilter = "todos" | "marcos";

export const TimelineClient = () => {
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
        <div className="flex w-full flex-col gap-6">
            <DashboardHeader
                title="Linha do Tempo"
                subtitle="Registre e organize os momentos marcantes da história."
                actions={
                    <button
                        type="button"
                        className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-primary bg-primary px-4 text-[13.5px] font-medium leading-none text-on-primary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-primary-hover hover:not-disabled:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45"
                        onClick={handleOpenNew}
                    >
                        <Plus size={16} aria-hidden="true" />
                        Novo momento
                    </button>
                }
            />

            {error && (
                <div className="flex items-center gap-2.5 rounded-sm border border-[#fecaca] bg-danger-subtle px-3.5 py-3 text-[13px] font-medium text-danger">
                    {error}
                </div>
            )}

            {events.length > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-4.5" role="tablist" aria-label="Filtrar momentos">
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
                            Todos <span className="text-xs tabular-nums text-text-muted">{events.length}</span>
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={filter === "marcos"}
                            className={cn(
                                "inline-flex cursor-pointer items-baseline gap-1.5 border-0 border-b-[1.5px] border-transparent bg-transparent py-1.5 text-[13.5px] font-medium text-text-muted transition-[color,border-color] duration-140 ease-out-smooth hover:text-text",
                                filter === "marcos" && "border-b-text text-text",
                            )}
                            onClick={() => setFilter("marcos")}
                        >
                            Marcos <span className="text-xs tabular-nums text-text-muted">{milestonesCount}</span>
                        </button>
                    </div>
                </div>
            )}

            {loading && events.length === 0 ? null : events.length === 0 ? (
                <EmptyState
                    icon={<History size={20} />}
                    title="Nenhum momento registrado"
                    description="Comece adicionando o primeiro encontro, viagem ou data especial."
                    action={
                        <button
                            type="button"
                            className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-primary bg-primary px-4 text-[13.5px] font-medium leading-none text-on-primary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-primary-hover hover:not-disabled:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45"
                            onClick={handleOpenNew}
                        >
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
