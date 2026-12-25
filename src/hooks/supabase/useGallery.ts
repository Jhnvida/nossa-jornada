"use client";

import { fetchWithCache, getCached, setCached, subscribeCache } from "@/lib/client-cache";
import { supabase } from "@/lib/supabase";
import type { GalleryPhoto } from "@/types";
import { useCallback, useEffect, useState } from "react";

export interface GalleryImage extends GalleryPhoto {
    name: string;
    url: string;
}

const BUCKET_NAME = "journey_images";
const CACHE_KEY = "gallery";

function toGalleryImage(photo: GalleryPhoto): GalleryImage {
    const { data: publicUrlData } = supabase.storage.from(BUCKET_NAME).getPublicUrl(photo.storage_path);
    return {
        ...photo,
        name: photo.storage_path,
        url: publicUrlData.publicUrl,
    };
}

async function queryGallery(): Promise<GalleryImage[]> {
    const { data, error } = await supabase
        .from("gallery_photos")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        throw new Error("Erro ao carregar imagens da galeria.");
    }

    return ((data as GalleryPhoto[] | null) ?? []).map(toGalleryImage);
}

export const useGallery = (enabled = true) => {
    const cached = getCached<GalleryImage[]>(CACHE_KEY);
    const [images, setImages] = useState<GalleryImage[]>(cached ?? []);
    const [loading, setLoading] = useState(enabled && cached === undefined);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!enabled) return;

        const unsub = subscribeCache(CACHE_KEY, () => {
            const next = getCached<GalleryImage[]>(CACHE_KEY);
            if (next !== undefined) {
                setImages(next);
            }
        });

        let active = true;
        fetchWithCache(CACHE_KEY, queryGallery)
            .then((data) => {
                if (!active) return;
                setImages(data);
                setError(null);
            })
            .catch((err: unknown) => {
                if (!active) return;
                setError(err instanceof Error ? err.message : "Erro ao carregar imagens da galeria.");
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
            unsub();
        };
    }, [enabled]);

    const uploadImage = useCallback(async (file: File) => {
        setLoading(true);
        setError(null);
        const fileExt = file.name.split(".").pop();
        const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;

        const { error: uploadError } = await supabase.storage.from(BUCKET_NAME).upload(fileName, file);

        if (uploadError) {
            setError("Erro ao fazer upload da imagem no storage.");
            setLoading(false);
            return;
        }

        const { data, error: dbError } = await supabase
            .from("gallery_photos")
            .insert([{ storage_path: fileName }])
            .select("*")
            .single();

        if (dbError || !data) {
            setError("Erro ao salvar referência da imagem.");
        } else {
            const prev = getCached<GalleryImage[]>(CACHE_KEY) ?? [];
            setCached(CACHE_KEY, [toGalleryImage(data as GalleryPhoto), ...prev]);
        }

        setLoading(false);
    }, []);

    const deleteImage = useCallback(async (name: string) => {
        setLoading(true);
        setError(null);

        const { error: dbError } = await supabase.from("gallery_photos").delete().eq("storage_path", name);

        if (dbError) {
            setError("Erro ao excluir a referência da imagem.");
            setLoading(false);
            return;
        }

        const { error: storageError } = await supabase.storage.from(BUCKET_NAME).remove([name]);

        if (storageError) {
            setError("Erro ao excluir o arquivo da imagem.");
        } else {
            const prev = getCached<GalleryImage[]>(CACHE_KEY) ?? [];
            setCached(
                CACHE_KEY,
                prev.filter((img) => img.name !== name),
            );
        }

        setLoading(false);
    }, []);

    return { images, loading, error, uploadImage, deleteImage };
};
