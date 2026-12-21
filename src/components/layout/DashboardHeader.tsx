import type { ReactNode } from "react";
import styles from "./DashboardHeader.module.css";

interface DashboardHeaderProps {
    title: string;
    subtitle: string;
    actions?: ReactNode;
}

export const DashboardHeader = ({ title, subtitle, actions }: DashboardHeaderProps) => {
    return (
        <header className={styles.header}>
            <div className={styles.text}>
                <h1 className={styles.title}>{title}</h1>
                <p className={styles.subtitle}>{subtitle}</p>
            </div>
            {actions && <div className={styles.actions}>{actions}</div>}
        </header>
    );
};
