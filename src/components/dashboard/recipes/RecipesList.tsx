import { AdminListCard } from "@/components/ui/AdminListCard";
import type { Recipe } from "@/types";

interface RecipesListProps {
    recipes: Recipe[];
    onEdit: (recipe: Recipe) => void;
    onDelete: (recipe: Recipe) => void;
}

export const RecipesList = ({ recipes, onEdit, onDelete }: RecipesListProps) => {
    return (
        <div className="flex flex-col border-t border-border">
            {recipes.map((recipe) => (
                <AdminListCard
                    key={recipe.id}
                    imageUrl={recipe.image_url}
                    imageAlt={recipe.title}
                    badge={
                        <span className="inline-flex items-center whitespace-nowrap text-xs font-medium leading-none text-text-muted">
                            {recipe.ingredients.length}{" "}
                            {recipe.ingredients.length === 1 ? "ingrediente" : "ingredientes"}
                        </span>
                    }
                    onEdit={() => onEdit(recipe)}
                    onDelete={() => onDelete(recipe)}
                >
                    <h3 className="font-heading text-[17px] font-medium leading-tight tracking-[-0.015em] text-text">
                        {recipe.title}
                    </h3>
                    {recipe.description && (
                        <p className="mt-0.5 line-clamp-2 max-w-[60ch] text-[13.5px] leading-normal text-text-secondary">
                            {recipe.description}
                        </p>
                    )}
                </AdminListCard>
            ))}
        </div>
    );
};
