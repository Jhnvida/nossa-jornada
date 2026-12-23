import { Sidebar } from "@/components/layout/Sidebar";
import { ProtectedRoute } from "@/components/routing/ProtectedRoute";
import type { ReactNode } from "react";

export const instant = false;

export default function DashboardLayout({ children }: { children: ReactNode }) {
    return (
        <ProtectedRoute>
            <div className="flex min-h-screen w-full flex-col bg-bg min-[860px]:h-screen min-[860px]:flex-row min-[860px]:overflow-hidden">
                <a
                    href="#dashboard-main"
                    className="absolute -top-25 left-4 z-2000 rounded-sm bg-primary px-4 py-2.5 text-[13px] font-medium text-on-primary transition-[top] duration-140 ease-out-smooth focus:top-4"
                >
                    Pular para o conteúdo
                </a>

                <Sidebar />

                <main
                    id="dashboard-main"
                    className="flex min-w-0 flex-1 flex-col px-5 pt-6 pb-14 min-[860px]:overflow-y-auto min-[860px]:px-12 min-[860px]:pt-10 min-[860px]:pb-16"
                >
                    {children}
                </main>
            </div>
        </ProtectedRoute>
    );
}
