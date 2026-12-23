"use client";

import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { useRecipes } from "@/hooks/supabase/useRecipes";
import { useToast } from "@/hooks/ui/useToast";
import { cn } from "@/lib/utils";
import type { Recipe } from "@/types";
import { ChefHat, Plus } from "lucide-react";
import { useState } from "react";
import { RecipesForm } from "./RecipesForm";
import { RecipesList } from "./RecipesList";

type RecipeFilter = "todas" | "com_foto";

export const RecipesClient = () => {
    const { recipes, addRecipe, updateRecipe, removeRecipe, loading, error } = useRecipes();
    const { showToast } = useToast();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<Recipe | null>(null);
    const [filter, setFilter] = useState<RecipeFilter>("todas");

    const withPhotoCount = recipes.filter((r) => Boolean(r.image_url)).length;
    const filteredRecipes = filter === "com_foto" ? recipes.filter((r) => Boolean(r.image_url)) : recipes;

    function handleOpenNew() {
        setSelectedRecipe(null);
        setIsModalOpen(true);
    }

    function handleEdit(recipe: Recipe) {
        setSelectedRecipe(recipe);
        setIsModalOpen(true);
    }

    function handleCloseModal() {
        setIsModalOpen(false);
        setSelectedRecipe(null);
    }

    async function handleSave(data: Omit<Recipe, "id" | "created_at">) {
        if (selectedRecipe) {
            await updateRecipe(selectedRecipe.id, data);
            showToast("Receita atualizada.");
        } else {
            await addRecipe(data);
            showToast("Receita adicionada à cozinha.");
        }

        handleCloseModal();
    }

    async function handleConfirmDelete() {
        if (!deleteTarget) return;
        await removeRecipe(deleteTarget.id);
        setDeleteTarget(null);
        showToast("Receita excluída.");
    }

    return (
        <div className="flex w-full flex-col gap-6">
            <DashboardHeader
                title="Cozinha"
                subtitle="Salve receitas favoritas e ingredientes especiais."
                actions={
                    <button
                        type="button"
                        className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-primary bg-primary px-4 text-[13.5px] font-medium leading-none text-on-primary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-primary-hover hover:not-disabled:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45"
                        onClick={handleOpenNew}
                    >
                        <Plus size={16} aria-hidden="true" />
                        Nova receita
                    </button>
                }
            />

            {error && (
                <div className="flex items-center gap-2.5 rounded-sm border border-[#fecaca] bg-danger-subtle px-3.5 py-3 text-[13px] font-medium text-danger">
                    {error}
                </div>
            )}

            {recipes.length > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-4.5" role="tablist" aria-label="Filtrar receitas">
                        <button
                            type="button"
                            role="tab"
                            aria-selected={filter === "todas"}
                            className={cn(
                                "inline-flex cursor-pointer items-baseline gap-1.5 border-0 border-b-[1.5px] border-transparent bg-transparent py-1.5 text-[13.5px] font-medium text-text-muted transition-[color,border-color] duration-140 ease-out-smooth hover:text-text",
                                filter === "todas" && "border-b-text text-text",
                            )}
                            onClick={() => setFilter("todas")}
                        >
                            Todas <span className="text-xs tabular-nums text-text-muted">{recipes.length}</span>
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={filter === "com_foto"}
                            className={cn(
                                "inline-flex cursor-pointer items-baseline gap-1.5 border-0 border-b-[1.5px] border-transparent bg-transparent py-1.5 text-[13.5px] font-medium text-text-muted transition-[color,border-color] duration-140 ease-out-smooth hover:text-text",
                                filter === "com_foto" && "border-b-text text-text",
                            )}
                            onClick={() => setFilter("com_foto")}
                        >
                            Com foto <span className="text-xs tabular-nums text-text-muted">{withPhotoCount}</span>
                        </button>
                    </div>
                </div>
            )}

            {loading && recipes.length === 0 ? null : recipes.length === 0 ? (
                <EmptyState
                    icon={<ChefHat size={20} />}
                    title="Nenhuma receita salva"
                    description="Cadastre as receitas que vocês mais gostam de preparar juntos."
                    action={
                        <button
                            type="button"
                            className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-primary bg-primary px-4 text-[13.5px] font-medium leading-none text-on-primary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-primary-hover hover:not-disabled:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45"
                            onClick={handleOpenNew}
                        >
                            <Plus size={16} aria-hidden="true" />
                            Nova receita
                        </button>
                    }
                />
            ) : filteredRecipes.length === 0 ? (
                <EmptyState
                    icon={<ChefHat size={20} />}
                    title="Nenhuma receita com foto"
                    description="Edite uma receita e escolha uma foto da galeria para destacá-la aqui."
                />
            ) : (
                <RecipesList recipes={filteredRecipes} onEdit={handleEdit} onDelete={setDeleteTarget} />
            )}

            <Modal
                open={isModalOpen}
                onClose={handleCloseModal}
                title={selectedRecipe ? "Editar receita" : "Nova receita"}
                subtitle="Adicione o título, ingredientes e uma foto se quiser."
            >
                <RecipesForm
                    key={selectedRecipe?.id || "new"}
                    data={selectedRecipe}
                    onSave={handleSave}
                    onCancel={handleCloseModal}
                    loading={loading}
                />
            </Modal>

            <ConfirmDialog
                open={Boolean(deleteTarget)}
                title="Excluir receita"
                description={`Tem certeza que deseja excluir “${deleteTarget?.title || ""}”? Essa ação não pode ser desfeita.`}
                loading={loading}
                onConfirm={handleConfirmDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </div>
    );
};
