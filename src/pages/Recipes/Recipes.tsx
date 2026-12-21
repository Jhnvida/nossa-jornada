import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { useRecipes } from "@/hooks/useRecipes";
import { useToast } from "@/hooks/useToast";
import styles from "@/styles/admin.module.css";
import type { Recipe } from "@/types";
import { ChefHat, Plus } from "lucide-react";
import { useState } from "react";
import { RecipesForm } from "./components/RecipesForm";
import { RecipesList } from "./components/RecipesList";

type RecipeFilter = "todas" | "com_foto";

export const Recipes = () => {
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
        <div className={styles.container}>
            <DashboardHeader
                title="Cozinha"
                subtitle="Salve receitas favoritas e ingredientes especiais."
                actions={
                    <button type="button" className="btn btn-primary" onClick={handleOpenNew}>
                        <Plus size={16} aria-hidden="true" />
                        Nova receita
                    </button>
                }
            />

            {error && <div className="alert-error">{error}</div>}

            {recipes.length > 0 && (
                <div className={styles.toolbar}>
                    <div className={styles.filter_group} role="tablist" aria-label="Filtrar receitas">
                        <button
                            type="button"
                            role="tab"
                            aria-selected={filter === "todas"}
                            className={`${styles.filter_tab} ${filter === "todas" ? styles.filter_tab_active : ""}`}
                            onClick={() => setFilter("todas")}
                        >
                            Todas <span className={styles.count_pill}>{recipes.length}</span>
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={filter === "com_foto"}
                            className={`${styles.filter_tab} ${filter === "com_foto" ? styles.filter_tab_active : ""}`}
                            onClick={() => setFilter("com_foto")}
                        >
                            Com foto <span className={styles.count_pill}>{withPhotoCount}</span>
                        </button>
                    </div>
                </div>
            )}

            {loading && recipes.length === 0 ? (
                <div>
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className={`skeleton ${styles.skeleton_row}`} />
                    ))}
                </div>
            ) : recipes.length === 0 ? (
                <EmptyState
                    icon={<ChefHat size={20} />}
                    title="Nenhuma receita salva"
                    description="Cadastre as receitas que vocês mais gostam de preparar juntos."
                    action={
                        <button type="button" className="btn btn-primary" onClick={handleOpenNew}>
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
