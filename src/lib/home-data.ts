import type { Chapter, Recipe, Setting, TimelineEvent } from "@/types";
import { createClient } from "@supabase/supabase-js";
import { cacheLife, cacheTag } from "next/cache";

export interface HomeDataPayload {
    settings: Setting | null;
    events: TimelineEvent[];
    recipes: Recipe[];
    chapters: Chapter[];
}

export async function getHomeData(): Promise<HomeDataPayload | null> {
    "use cache";
    cacheLife("minutes");
    cacheTag("home-data");

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
        return null;
    }

    const supabase = createClient(supabaseUrl, supabaseKey, {
        auth: { persistSession: false, autoRefreshToken: false },
    });

    const [settingsRes, eventsRes, recipesRes, chaptersRes] = await Promise.all([
        supabase.from("settings").select("*").limit(1).maybeSingle(),
        supabase.from("timeline_events").select("*").order("date", { ascending: true }),
        supabase.from("recipes").select("*").order("created_at", { ascending: true }),
        supabase.from("chapters").select("*").order("status", { ascending: true }),
    ]);

    if (settingsRes.error && eventsRes.error && recipesRes.error && chaptersRes.error) {
        return null;
    }

    return {
        settings: (settingsRes.data as Setting | null) ?? null,
        events: (eventsRes.data as TimelineEvent[] | null) ?? [],
        recipes: (recipesRes.data as Recipe[] | null) ?? [],
        chapters: (chaptersRes.data as Chapter[] | null) ?? [],
    };
}
