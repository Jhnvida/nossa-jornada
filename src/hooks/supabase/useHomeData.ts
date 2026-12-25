"use client";

import { setCached } from "@/lib/client-cache";
import type { HomeDataPayload } from "@/lib/home-data";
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

export const useHomeData = (initialData?: HomeDataPayload | null): HomeData => {
    const hasInitial = Boolean(initialData);
    const [data, setData] = useState<HomeData>(() =>
        initialData
            ? {
                  settings: initialData.settings,
                  events: initialData.events,
                  recipes: initialData.recipes,
                  chapters: initialData.chapters,
                  ready: true,
              }
            : {
                  settings: null,
                  events: [],
                  recipes: [],
                  chapters: [],
                  ready: false,
              },
    );

    useEffect(() => {
        if (initialData) {
            setCached("settings", initialData.settings);
            setCached("events", initialData.events);
            setCached("recipes", initialData.recipes);
            setCached("chapters", initialData.chapters);
            return;
        }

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

                const nextSettings = (settingsRes.data as Setting | null) ?? null;
                const nextEvents = (eventsRes.data as TimelineEvent[] | null) ?? [];
                const nextRecipes = (recipesRes.data as Recipe[] | null) ?? [];
                const nextChapters = (chaptersRes.data as Chapter[] | null) ?? [];

                setCached("settings", nextSettings);
                setCached("events", nextEvents);
                setCached("recipes", nextRecipes);
                setCached("chapters", nextChapters);

                setData({
                    settings: nextSettings,
                    events: nextEvents,
                    recipes: nextRecipes,
                    chapters: nextChapters,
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
    }, [hasInitial, initialData]);

    return data;
};
