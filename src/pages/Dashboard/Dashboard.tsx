import { ProtectedRoute } from "@/components/routing/ProtectedRoute";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./components/Sidebar";
import styles from "./Dashboard.module.css";

export const Dashboard = () => {
    return (
        <ProtectedRoute>
            <div className={styles.shell}>
                <a href="#dashboard-main" className="skip-link">
                    Pular para o conteúdo
                </a>

                <Sidebar />

                <main id="dashboard-main" className={styles.content}>
                    <Outlet />
                </main>
            </div>
        </ProtectedRoute>
    );
};
