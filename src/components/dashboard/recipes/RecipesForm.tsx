"use client";

import { ImageSelector } from "@/components/ui/ImageSelector";
import type { Recipe } from "@/types";
import { useState, type FormEvent } from "react";

interface RecipesFormProps {
    data?: Recipe | null;
    onSave: (recipe: Omit<Recipe, "id" | "created_at">) => void;
    onCancel: () => void;
    loading?: boolean;
}

export const RecipesForm = ({ data, onSave, onCancel, loading }: RecipesFormProps) => {
    const [title, setTitle] = useState(data?.title || "");
    const [description, setDescription] = useState(data?.description || "");
    const [ingredientsText, setIngredientsText] = useState(data?.ingredients ? data.ingredients.join("\n") : "");
    const [imageUrl, setImageUrl] = useState(data?.image_url || "");

    const parsedIngredients = ingredientsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        onSave({
            title: title.trim(),
            description: description.trim() || null,
            ingredients: parsedIngredients,
            image_url: imageUrl || null,
        });
    }

    return (
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div className="flex min-w-0 flex-col gap-1.5">
                <label className="mb-1.5 inline-block text-[13px] font-medium text-text" htmlFor="recipe-title">
                    Nome da receita
                </label>
                <input
                    className="w-full rounded-sm border border-border bg-surface px-3 py-2.25 text-sm leading-normal text-text transition-colors duration-140 ease-out-smooth placeholder:text-text-muted hover:not-disabled:border-border-strong focus:border-text focus:outline-none disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-text-muted"
                    id="recipe-title"
                    name="title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ex: Risoto de limão siciliano…"
                    disabled={loading}
                    required
                />
            </div>

            <div className="flex min-w-0 flex-col gap-1.5">
                <label className="mb-1.5 inline-block text-[13px] font-medium text-text" htmlFor="recipe-description">
                    Descrição (opcional)
                </label>
                <textarea
                    className="min-h-23 w-full resize-y rounded-sm border border-border bg-surface px-3 py-2.25 text-sm leading-normal text-text transition-colors duration-140 ease-out-smooth placeholder:text-text-muted hover:not-disabled:border-border-strong focus:border-text focus:outline-none disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-text-muted"
                    id="recipe-description"
                    name="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Notas de preparo ou a história dessa receita…"
                    disabled={loading}
                />
            </div>

            <div className="flex min-w-0 flex-col gap-1.5">
                <div className="flex items-baseline justify-between">
                    <label
                        className="mb-1.5 inline-block text-[13px] font-medium text-text"
                        htmlFor="recipe-ingredients"
                    >
                        Ingredientes (um por linha)
                    </label>
                    <span className="text-xs text-text-muted">
                        {parsedIngredients.length} {parsedIngredients.length === 1 ? "item" : "itens"}
                    </span>
                </div>
                <textarea
                    className="min-h-23 w-full resize-y rounded-sm border border-border bg-surface px-3 py-2.25 text-sm leading-normal text-text transition-colors duration-140 ease-out-smooth placeholder:text-text-muted hover:not-disabled:border-border-strong focus:border-text focus:outline-none disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-text-muted"
                    id="recipe-ingredients"
                    name="ingredients"
                    value={ingredientsText}
                    onChange={(e) => setIngredientsText(e.target.value)}
                    placeholder={"2 xícaras de arroz arbóreo\n1 limão siciliano\nQueijo parmesão…"}
                    disabled={loading}
                    required
                />
            </div>

            <div className="flex min-w-0 flex-col gap-1.5">
                <span className="mb-1.5 inline-block text-[13px] font-medium text-text">Foto (opcional)</span>
                <ImageSelector value={imageUrl} onChange={setImageUrl} />
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                    type="submit"
                    className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-primary bg-primary px-4 text-[13.5px] font-medium leading-none text-on-primary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-primary-hover hover:not-disabled:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45"
                    disabled={loading}
                >
                    {loading ? "Salvando…" : data ? "Salvar alterações" : "Salvar receita"}
                </button>
                <button
                    type="button"
                    className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-border bg-surface px-4 text-[13.5px] font-medium leading-none text-text transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-border-strong hover:not-disabled:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-45"
                    onClick={onCancel}
                    disabled={loading}
                >
                    Cancelar
                </button>
            </div>
        </form>
    );
};
