"use client";

import { supabase } from "@/lib/supabase";
import type { Setting } from "@/types";
import { useEffect, useState } from "react";

export const useSettings = () => {
    const [settings, setSettings] = useState<Setting | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    async function fetchSettings() {
        setLoading(true);
        const { data, error: err } = await supabase.from("settings").select("*").limit(1).maybeSingle();

        if (err) {
            setError("Erro ao carregar configurações.");
        } else {
            setSettings(data);
        }

        setLoading(false);
    }

    useEffect(() => {
        let active = true;

        async function load() {
            const { data, error: err } = await supabase.from("settings").select("*").limit(1).maybeSingle();

            if (!active) return;
            if (err) setError("Erro ao carregar configurações.");
            else setSettings(data);
            setLoading(false);
        }

        load();

        return () => {
            active = false;
        };
    }, []);

    async function updateDate(date: string) {
        setLoading(true);

        if (!settings) {
            const { error: err } = await supabase.from("settings").insert({ relationship_start_date: date });

            if (err) setError("Erro ao salvar configurações.");
            else await fetchSettings();

            return;
        }

        const { error: err } = await supabase
            .from("settings")
            .update({ relationship_start_date: date })
            .eq("id", settings.id);

        if (err) setError("Erro ao atualizar configurações.");
        else await fetchSettings();
    }

    return { settings, loading, error, updateDate };
};
