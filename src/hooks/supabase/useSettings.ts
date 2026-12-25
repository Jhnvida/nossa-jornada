"use client";

import { revalidateHomeData } from "@/app/actions/revalidate";
import { fetchWithCache, getCached, setCached, subscribeCache } from "@/lib/client-cache";
import { supabase } from "@/lib/supabase";
import type { Setting } from "@/types";
import { useCallback, useEffect, useState } from "react";

const CACHE_KEY = "settings";

async function querySettings(): Promise<Setting | null> {
    const { data, error } = await supabase.from("settings").select("*").limit(1).maybeSingle();

    if (error) {
        throw new Error("Erro ao carregar configurações.");
    }

    return (data as Setting | null) ?? null;
}

export const useSettings = () => {
    const cached = getCached<Setting | null>(CACHE_KEY);
    const [settings, setSettings] = useState<Setting | null>(cached ?? null);
    const [loading, setLoading] = useState(cached === undefined);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const unsub = subscribeCache(CACHE_KEY, () => {
            const next = getCached<Setting | null>(CACHE_KEY);
            if (next !== undefined) {
                setSettings(next);
            }
        });

        let active = true;
        fetchWithCache(CACHE_KEY, querySettings)
            .then((data) => {
                if (!active) return;
                setSettings(data);
                setError(null);
            })
            .catch((err: unknown) => {
                if (!active) return;
                setError(err instanceof Error ? err.message : "Erro ao carregar configurações.");
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
            unsub();
        };
    }, []);

    const updateDate = useCallback(async (date: string) => {
        setLoading(true);
        setError(null);
        const current = getCached<Setting | null>(CACHE_KEY);

        if (!current) {
            const { data, error: err } = await supabase
                .from("settings")
                .insert({ relationship_start_date: date })
                .select("*")
                .single();

            if (err || !data) setError("Erro ao salvar configurações.");
            else {
                setCached(CACHE_KEY, data as Setting);
                void revalidateHomeData().catch(() => {});
            }

            setLoading(false);
            return;
        }

        const { data, error: err } = await supabase
            .from("settings")
            .update({ relationship_start_date: date })
            .eq("id", current.id)
            .select("*")
            .single();

        if (err || !data) setError("Erro ao atualizar configurações.");
        else {
            setCached(CACHE_KEY, data as Setting);
            void revalidateHomeData().catch(() => {});
        }

        setLoading(false);
    }, []);

    return { settings, loading, error, updateDate };
};
