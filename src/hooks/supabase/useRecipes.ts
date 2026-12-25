"use client";

import { revalidateHomeData } from "@/app/actions/revalidate";
import { fetchWithCache, getCached, setCached, subscribeCache } from "@/lib/client-cache";
import { supabase } from "@/lib/supabase";
import type { Recipe } from "@/types";
import { useCallback, useEffect, useState } from "react";

const CACHE_KEY = "recipes";

async function queryRecipes(): Promise<Recipe[]> {
    const { data, error } = await supabase
        .from("recipes")
        .select("*")
        .order("created_at", { ascending: true });

    if (error) {
        throw new Error("Erro ao carregar receitas.");
    }

    return (data as Recipe[] | null) ?? [];
}

export const useRecipes = () => {
    const cached = getCached<Recipe[]>(CACHE_KEY);
    const [recipes, setRecipes] = useState<Recipe[]>(cached ?? []);
    const [loading, setLoading] = useState(cached === undefined);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const unsub = subscribeCache(CACHE_KEY, () => {
            const next = getCached<Recipe[]>(CACHE_KEY);
            if (next !== undefined) {
                setRecipes(next);
            }
        });

        let active = true;
        fetchWithCache(CACHE_KEY, queryRecipes)
            .then((data) => {
                if (!active) return;
                setRecipes(data);
                setError(null);
            })
            .catch((err: unknown) => {
                if (!active) return;
                setError(err instanceof Error ? err.message : "Erro ao carregar receitas.");
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
            unsub();
        };
    }, []);

    const addRecipe = useCallback(async (recipe: Omit<Recipe, "id" | "created_at">) => {
        setLoading(true);
        setError(null);
        const { data, error: err } = await supabase
            .from("recipes")
            .insert(recipe)
            .select("*")
            .single();

        if (err || !data) {
            setError("Erro ao adicionar receita.");
        } else {
            const prev = getCached<Recipe[]>(CACHE_KEY) ?? [];
            setCached(CACHE_KEY, [...prev, data as Recipe]);
            void revalidateHomeData().catch(() => {});
        }
        setLoading(false);
    }, []);

    const updateRecipe = useCallback(async (id: string, updates: Partial<Recipe>) => {
        setLoading(true);
        setError(null);
        const { data, error: err } = await supabase
            .from("recipes")
            .update(updates)
            .eq("id", id)
            .select("*")
            .single();

        if (err || !data) {
            setError("Erro ao atualizar receita.");
        } else {
            const prev = getCached<Recipe[]>(CACHE_KEY) ?? [];
            setCached(
                CACHE_KEY,
                prev.map((item) => (item.id === id ? (data as Recipe) : item)),
            );
            void revalidateHomeData().catch(() => {});
        }
        setLoading(false);
    }, []);

    const removeRecipe = useCallback(async (id: string) => {
        setLoading(true);
        setError(null);
        const { error: err } = await supabase.from("recipes").delete().eq("id", id);

        if (err) {
            setError("Erro ao excluir receita.");
        } else {
            const prev = getCached<Recipe[]>(CACHE_KEY) ?? [];
            setCached(
                CACHE_KEY,
                prev.filter((item) => item.id !== id),
            );
            void revalidateHomeData().catch(() => {});
        }
        setLoading(false);
    }, []);

    return { recipes, loading, error, addRecipe, updateRecipe, removeRecipe };
};
