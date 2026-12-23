"use client";

import { supabase } from "@/lib/supabase";
import type { Chapter, Recipe, Setting, TimelineEvent } from "@/types";
import { useEffect, useState } from "react";

interface HomeData {
    settings: Setting | null;
    events: TimelineEvent[];
    recipes: Recipe[];
    chapters: Chapter[];
    ready: boolean;
}

export const useHomeData = (): HomeData => {
    const [data, setData] = useState<HomeData>({
        settings: null,
        events: [],
        recipes: [],
        chapters: [],
        ready: false,
    });

    useEffect(() => {
        let active = true;

        async function loadAll() {
            try {
                const [settingsRes, eventsRes, recipesRes, chaptersRes] = await Promise.all([
                    supabase.from("settings").select("*").limit(1).maybeSingle(),
                    supabase.from("timeline_events").select("*").order("date", { ascending: true }),
                    supabase.from("recipes").select("*").order("created_at", { ascending: true }),
                    supabase.from("chapters").select("*").order("status", { ascending: true }),
                ]);

                if (!active) return;

                setData({
                    settings: (settingsRes.data as Setting | null) ?? null,
                    events: (eventsRes.data as TimelineEvent[] | null) ?? [],
                    recipes: (recipesRes.data as Recipe[] | null) ?? [],
                    chapters: (chaptersRes.data as Chapter[] | null) ?? [],
                    ready: true,
                });
            } catch (err) {
                console.error("Failed to load home data:", err);
                if (active) {
                    setData((prev) => ({ ...prev, ready: true }));
                }
            }
        }

        loadAll();

        return () => {
            active = false;
        };
    }, []);

    return data;
};
