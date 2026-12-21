import { SectionHeader } from "@/components/ui/SectionHeader";
import { useRecipes } from "@/hooks/useRecipes";
import { KitchenCard } from "@/pages/Home/components/KitchenCard";
import styles from "./Kitchen.module.css";

export const Kitchen = () => {
    const { recipes } = useRecipes();

    if (!recipes || recipes.length === 0) return null;

    return (
        <section className={styles.kitchen_section} id="kitchen">
            <div className={styles.section_inner}>
                <SectionHeader title="Cozinha" />

                <div className={styles.list}>
                    {recipes.map((recipe, index) => (
                        <KitchenCard key={recipe.id} recipe={recipe} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};
