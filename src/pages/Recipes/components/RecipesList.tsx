import { AdminListCard } from "@/components/ui/AdminListCard";
import styles from "@/styles/admin.module.css";
import type { Recipe } from "@/types";

interface RecipesListProps {
    recipes: Recipe[];
    onEdit: (recipe: Recipe) => void;
    onDelete: (recipe: Recipe) => void;
}

export const RecipesList = ({ recipes, onEdit, onDelete }: RecipesListProps) => {
    return (
        <div className={styles.folio_list}>
            {recipes.map((recipe) => (
                <AdminListCard
                    key={recipe.id}
                    imageUrl={recipe.image_url}
                    imageAlt={recipe.title}
                    badge={
                        <span className="tag">
                            {recipe.ingredients.length}{" "}
                            {recipe.ingredients.length === 1 ? "ingrediente" : "ingredientes"}
                        </span>
                    }
                    onEdit={() => onEdit(recipe)}
                    onDelete={() => onDelete(recipe)}
                >
                    <h3 className={styles.item_title}>{recipe.title}</h3>
                    {recipe.description && <p className={styles.item_description}>{recipe.description}</p>}
                </AdminListCard>
            ))}
        </div>
    );
};
