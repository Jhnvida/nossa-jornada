"use client";

import { revalidateHomeData } from "@/app/actions/revalidate";
import { fetchWithCache, getCached, setCached, subscribeCache } from "@/lib/client-cache";
import { supabase } from "@/lib/supabase";
import type { TimelineEvent } from "@/types";
import { useCallback, useEffect, useState } from "react";

const CACHE_KEY = "events";

async function queryEvents(): Promise<TimelineEvent[]> {
    const { data, error } = await supabase
        .from("timeline_events")
        .select("*")
        .order("date", { ascending: true });

    if (error) {
        throw new Error("Erro ao carregar eventos da linha do tempo.");
    }

    return (data as TimelineEvent[] | null) ?? [];
}

function sortByDateAsc(list: TimelineEvent[]): TimelineEvent[] {
    return [...list].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
}

export const useEvents = () => {
    const cached = getCached<TimelineEvent[]>(CACHE_KEY);
    const [events, setEvents] = useState<TimelineEvent[]>(cached ?? []);
    const [loading, setLoading] = useState(cached === undefined);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const unsub = subscribeCache(CACHE_KEY, () => {
            const next = getCached<TimelineEvent[]>(CACHE_KEY);
            if (next !== undefined) {
                setEvents(next);
            }
        });

        let active = true;
        fetchWithCache(CACHE_KEY, queryEvents)
            .then((data) => {
                if (!active) return;
                setEvents(data);
                setError(null);
            })
            .catch((err: unknown) => {
                if (!active) return;
                setError(err instanceof Error ? err.message : "Erro ao carregar eventos da linha do tempo.");
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
            unsub();
        };
    }, []);

    const addEvent = useCallback(async (event: Omit<TimelineEvent, "id" | "created_at">) => {
        setLoading(true);
        setError(null);
        const { data, error: err } = await supabase
            .from("timeline_events")
            .insert(event)
            .select("*")
            .single();

        if (err || !data) {
            setError("Erro ao adicionar evento.");
        } else {
            const prev = getCached<TimelineEvent[]>(CACHE_KEY) ?? [];
            setCached(CACHE_KEY, sortByDateAsc([...prev, data as TimelineEvent]));
            void revalidateHomeData().catch(() => {});
        }
        setLoading(false);
    }, []);

    const updateEvent = useCallback(async (id: string, updates: Partial<TimelineEvent>) => {
        setLoading(true);
        setError(null);
        const { data, error: err } = await supabase
            .from("timeline_events")
            .update(updates)
            .eq("id", id)
            .select("*")
            .single();

        if (err || !data) {
            setError("Erro ao atualizar evento.");
        } else {
            const prev = getCached<TimelineEvent[]>(CACHE_KEY) ?? [];
            const updated = prev.map((item) => (item.id === id ? (data as TimelineEvent) : item));
            setCached(CACHE_KEY, sortByDateAsc(updated));
            void revalidateHomeData().catch(() => {});
        }
        setLoading(false);
    }, []);

    const removeEvent = useCallback(async (id: string) => {
        setLoading(true);
        setError(null);
        const { error: err } = await supabase.from("timeline_events").delete().eq("id", id);

        if (err) {
            setError("Erro ao excluir evento.");
        } else {
            const prev = getCached<TimelineEvent[]>(CACHE_KEY) ?? [];
            setCached(
                CACHE_KEY,
                prev.filter((item) => item.id !== id),
            );
            void revalidateHomeData().catch(() => {});
        }
        setLoading(false);
    }, []);

    return { events, loading, error, addEvent, updateEvent, removeEvent };
};
