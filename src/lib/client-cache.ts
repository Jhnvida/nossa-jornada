"use client";

interface CacheEntry<T> {
    data: T;
    updatedAt: number;
}

const DEFAULT_STALE_MS = 30_000;

const store = new Map<string, CacheEntry<unknown>>();
const inFlight = new Map<string, Promise<unknown>>();
const listeners = new Map<string, Set<() => void>>();

function notify(key: string) {
    const subs = listeners.get(key);
    if (!subs) return;
    subs.forEach((cb) => cb());
}

export function getCached<T>(key: string): T | undefined {
    const entry = store.get(key);
    return entry ? (entry.data as T) : undefined;
}

export function isCacheFresh(key: string, staleMs = DEFAULT_STALE_MS): boolean {
    const entry = store.get(key);
    if (!entry) return false;
    return Date.now() - entry.updatedAt < staleMs;
}

export function setCached<T>(key: string, data: T): void {
    store.set(key, { data, updatedAt: Date.now() });
    notify(key);
}

export function subscribeCache(key: string, listener: () => void): () => void {
    let subs = listeners.get(key);
    if (!subs) {
        subs = new Set();
        listeners.set(key, subs);
    }
    subs.add(listener);
    return () => {
        subs?.delete(listener);
        if (subs && subs.size === 0) {
            listeners.delete(key);
        }
    };
}

export async function fetchWithCache<T>(
    key: string,
    fetcher: () => Promise<T>,
    options?: { force?: boolean; staleMs?: number },
): Promise<T> {
    const force = Boolean(options?.force);
    const staleMs = options?.staleMs ?? DEFAULT_STALE_MS;

    if (!force && isCacheFresh(key, staleMs)) {
        return store.get(key)!.data as T;
    }

    const existing = inFlight.get(key);
    if (existing) {
        return existing as Promise<T>;
    }

    const promise = fetcher()
        .then((data) => {
            setCached(key, data);
            return data;
        })
        .finally(() => {
            inFlight.delete(key);
        });

    inFlight.set(key, promise);
    return promise;
}
