import { AuthProvider } from "@/components/providers/AuthProvider";
import { ToastProvider } from "@/components/providers/ToastProvider";
import { Chapters } from "@/pages/Chapters/Chapters";
import { Dashboard } from "@/pages/Dashboard/Dashboard";
import { Overview } from "@/pages/Dashboard/Overview";
import { Gallery } from "@/pages/Gallery/Gallery";
import { Home } from "@/pages/Home/Home";
import { Login } from "@/pages/Login/Login";
import { Recipes } from "@/pages/Recipes/Recipes";
import { Settings } from "@/pages/Settings/Settings";
import { Timeline } from "@/pages/Timeline/Timeline";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import styles from "./App.module.css";

export const App = () => {
    return (
        <BrowserRouter>
            <AuthProvider>
                <ToastProvider>
                    <div className={styles.app_container}>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/dashboard" element={<Dashboard />}>
                                <Route index element={<Overview />} />
                                <Route path="timeline" element={<Timeline />} />
                                <Route path="gallery" element={<Gallery />} />
                                <Route path="chapters" element={<Chapters />} />
                                <Route path="recipes" element={<Recipes />} />
                                <Route path="settings" element={<Settings />} />
                            </Route>
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </div>
                </ToastProvider>
            </AuthProvider>
        </BrowserRouter>
    );
};
