"use client";

import { revalidateHomeData } from "@/app/actions/revalidate";
import { fetchWithCache, getCached, setCached, subscribeCache } from "@/lib/client-cache";
import { supabase } from "@/lib/supabase";
import type { Chapter } from "@/types";
import { useCallback, useEffect, useState } from "react";

const CACHE_KEY = "chapters";

async function queryChapters(): Promise<Chapter[]> {
    const { data, error } = await supabase.from("chapters").select("*").order("status", { ascending: true });

    if (error) {
        throw new Error("Erro ao carregar capítulos.");
    }

    return (data as Chapter[] | null) ?? [];
}

function sortByStatusAsc(list: Chapter[]): Chapter[] {
    return [...list].sort((a, b) => (a.status < b.status ? -1 : a.status > b.status ? 1 : 0));
}

export const useChapters = () => {
    const cached = getCached<Chapter[]>(CACHE_KEY);
    const [chapters, setChapters] = useState<Chapter[]>(cached ?? []);
    const [loading, setLoading] = useState(cached === undefined);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const unsub = subscribeCache(CACHE_KEY, () => {
            const next = getCached<Chapter[]>(CACHE_KEY);
            if (next !== undefined) {
                setChapters(next);
            }
        });

        let active = true;
        fetchWithCache(CACHE_KEY, queryChapters)
            .then((data) => {
                if (!active) return;
                setChapters(data);
                setError(null);
            })
            .catch((err: unknown) => {
                if (!active) return;
                setError(err instanceof Error ? err.message : "Erro ao carregar capítulos.");
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
            unsub();
        };
    }, []);

    const addChapter = useCallback(async (chapter: Omit<Chapter, "id" | "created_at">) => {
        setLoading(true);
        setError(null);
        const { data, error: err } = await supabase
            .from("chapters")
            .insert(chapter)
            .select("*")
            .single();

        if (err || !data) {
            setError("Erro ao adicionar capítulo.");
        } else {
            const prev = getCached<Chapter[]>(CACHE_KEY) ?? [];
            setCached(CACHE_KEY, sortByStatusAsc([...prev, data as Chapter]));
            void revalidateHomeData().catch(() => {});
        }
        setLoading(false);
    }, []);

    const updateChapter = useCallback(async (id: string, updates: Partial<Chapter>) => {
        const prev = getCached<Chapter[]>(CACHE_KEY) ?? [];
        const optimistic = sortByStatusAsc(
            prev.map((item) => (item.id === id ? { ...item, ...updates } : item)),
        );
        setCached(CACHE_KEY, optimistic);
        setError(null);

        const { data, error: err } = await supabase
            .from("chapters")
            .update(updates)
            .eq("id", id)
            .select("*")
            .single();

        if (err || !data) {
            setCached(CACHE_KEY, prev);
            setError("Erro ao atualizar capítulo.");
        } else {
            const current = getCached<Chapter[]>(CACHE_KEY) ?? [];
            setCached(
                CACHE_KEY,
                sortByStatusAsc(current.map((item) => (item.id === id ? (data as Chapter) : item))),
            );
            void revalidateHomeData().catch(() => {});
        }
    }, []);

    const removeChapter = useCallback(async (id: string) => {
        setLoading(true);
        setError(null);
        const { error: err } = await supabase.from("chapters").delete().eq("id", id);

        if (err) {
            setError("Erro ao excluir capítulo.");
        } else {
            const prev = getCached<Chapter[]>(CACHE_KEY) ?? [];
            setCached(
                CACHE_KEY,
                prev.filter((item) => item.id !== id),
            );
            void revalidateHomeData().catch(() => {});
        }
        setLoading(false);
    }, []);

    return { chapters, loading, error, addChapter, updateChapter, removeChapter };
};
