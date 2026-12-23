"use client";

import { useAuth } from "@/hooks/supabase/useAuth";
import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

export const ProtectedRoute = ({ children }: { children: ReactNode }) => {
    const { isAuthenticated, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !isAuthenticated) {
            router.replace("/login");
        }
    }, [isAuthenticated, loading, router]);

    if (loading || !isAuthenticated) {
        return null;
    }

    return <>{children}</>;
};
