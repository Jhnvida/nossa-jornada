import { useAuth } from "@/hooks/useAuth";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import styles from "./Sidebar.module.css";

const navItems = [
    { to: "/dashboard", label: "Visão Geral", end: true },
    { to: "/dashboard/timeline", label: "Linha do Tempo", end: false },
    { to: "/dashboard/recipes", label: "Cozinha", end: false },
    { to: "/dashboard/chapters", label: "Planos", end: false },
    { to: "/dashboard/gallery", label: "Galeria", end: false },
    { to: "/dashboard/settings", label: "Configurações", end: false },
];

export const Sidebar = () => {
    const { signOut } = useAuth();
    const navigate = useNavigate();
    const [mobileOpen, setMobileOpen] = useState(false);

    function handleSignOut() {
        signOut();
        navigate("/login", { replace: true });
    }

    function closeMobile() {
        setMobileOpen(false);
    }

    return (
        <aside className={styles.sidebar} aria-label="Navegação do painel">
            <div className={styles.header}>
                <Link to="/dashboard" className={styles.brand} onClick={closeMobile}>
                    A Nossa Jornada
                </Link>

                <button
                    type="button"
                    className={styles.mobile_toggle}
                    onClick={() => setMobileOpen((prev) => !prev)}
                    aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
                    aria-expanded={mobileOpen}
                >
                    {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
                </button>
            </div>

            <nav className={`${styles.nav_panel} ${mobileOpen ? styles.nav_panel_open : ""}`}>
                <div className={styles.nav_list}>
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            onClick={closeMobile}
                            className={({ isActive }) => `${styles.nav_item} ${isActive ? styles.active : ""}`}
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </div>

                <div className={styles.footer}>
                    <Link to="/" className={styles.footer_link} onClick={closeMobile}>
                        <span>Ver site</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>

                    <button type="button" onClick={handleSignOut} className={styles.logout_btn}>
                        Sair
                    </button>
                </div>
            </nav>
        </aside>
    );
};
