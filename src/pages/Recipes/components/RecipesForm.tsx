import { ImageSelector } from "@/components/ui/ImageSelector";
import styles from "@/styles/admin.module.css";
import type { Recipe } from "@/types";
import { useState, type SubmitEvent } from "react";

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

    function handleSubmit(e: SubmitEvent) {
        e.preventDefault();
        onSave({
            title: title.trim(),
            description: description.trim() || null,
            ingredients: parsedIngredients,
            image_url: imageUrl || null,
        });
    }

    return (
        <form className={styles.form_stack} onSubmit={handleSubmit}>
            <div className={styles.form_group}>
                <label className="form-label" htmlFor="recipe-title">
                    Nome da receita
                </label>
                <input
                    className="form-input"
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

            <div className={styles.form_group}>
                <label className="form-label" htmlFor="recipe-description">
                    Descrição (opcional)
                </label>
                <textarea
                    className="form-input"
                    id="recipe-description"
                    name="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Notas de preparo ou a história dessa receita…"
                    disabled={loading}
                />
            </div>

            <div className={styles.form_group}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <label className="form-label" htmlFor="recipe-ingredients">
                        Ingredientes (um por linha)
                    </label>
                    <span className="form-hint">
                        {parsedIngredients.length} {parsedIngredients.length === 1 ? "item" : "itens"}
                    </span>
                </div>
                <textarea
                    className="form-input"
                    id="recipe-ingredients"
                    name="ingredients"
                    value={ingredientsText}
                    onChange={(e) => setIngredientsText(e.target.value)}
                    placeholder={"2 xícaras de arroz arbóreo\n1 limão siciliano\nQueijo parmesão…"}
                    disabled={loading}
                    required
                />
            </div>

            <div className={styles.form_group}>
                <span className="form-label">Foto (opcional)</span>
                <ImageSelector value={imageUrl} onChange={setImageUrl} />
            </div>

            <div className={styles.form_actions}>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? "Salvando…" : data ? "Salvar alterações" : "Salvar receita"}
                </button>
                <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={loading}>
                    Cancelar
                </button>
            </div>
        </form>
    );
};
