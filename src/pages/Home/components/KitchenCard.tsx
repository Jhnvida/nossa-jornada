import { SmoothImage } from "@/components/ui/SmoothImage";
import type { Recipe } from "@/types";
import styles from "./KitchenCard.module.css";

export const KitchenCard = ({ recipe, index }: { recipe: Recipe; index: number }) => {
    return (
        <article className={styles.row} data-reveal="">
            {recipe.image_url && (
                <div className={styles.media}>
                    <SmoothImage src={recipe.image_url} alt={recipe.title} eager={index === 0} />
                </div>
            )}

            <div className={styles.content}>
                <h3 className={styles.title}>{recipe.title}</h3>
                {recipe.description && <p className={styles.description}>{recipe.description}</p>}

                {recipe.ingredients && recipe.ingredients.length > 0 && (
                    <div className={styles.ingredients}>
                        <span className={styles.ingredients_label}>Ingredientes</span>
                        <ul className={styles.ingredients_list}>
                            {recipe.ingredients.map((item, idx) => (
                                <li key={`${recipe.id}-ing-${idx}`} className={styles.ingredient_item}>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </article>
    );
};
