import { SmoothImage } from "@/components/ui/SmoothImage";
import type { Recipe } from "@/types";

export const KitchenCard = ({ recipe, index }: { recipe: Recipe; index: number }) => {
    return (
        <article
            className="grid grid-cols-1 gap-6 border-b border-border py-8 first:pt-0 last:border-b-0 last:pb-0 md:grid-cols-[minmax(0,360px)_minmax(0,1fr)] md:items-start md:gap-11 md:py-10 md:first:pt-0 md:last:pb-0"
            data-reveal=""
        >
            {recipe.image_url && (
                <div className="aspect-4/3 w-full overflow-hidden bg-surface-subtle">
                    <SmoothImage src={recipe.image_url} alt={recipe.title} eager={index === 0} />
                </div>
            )}

            <div className="flex flex-col gap-2.5">
                <h3 className="font-heading text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-text">
                    {recipe.title}
                </h3>
                {recipe.description && (
                    <p className="max-w-[56ch] text-[14.5px] leading-[1.6] text-text-secondary">{recipe.description}</p>
                )}

                {recipe.ingredients && recipe.ingredients.length > 0 && (
                    <div className="mt-1.5 flex flex-col gap-2">
                        <span className="text-[12.5px] font-medium text-text-muted">Ingredientes</span>
                        <ul className="grid list-disc grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-6 gap-y-1.5 pl-4">
                            {recipe.ingredients.map((item, idx) => (
                                <li
                                    key={`${recipe.id}-ing-${idx}`}
                                    className="text-sm leading-normal text-text-secondary"
                                >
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
