import { useSettings } from "@/hooks/useSettings";
import { timeDiff } from "@/utils/timeDiff";
import { useEffect, useState } from "react";
import styles from "./Hero.module.css";

export const Hero = () => {
    const { settings, loading } = useSettings();
    const [time, setTime] = useState({ years: 0, months: 0, days: 0, totalDays: 0 });

    useEffect(() => {
        if (!settings?.relationship_start_date) return;

        function updateTime() {
            if (settings?.relationship_start_date) {
                setTime(timeDiff(settings.relationship_start_date));
            }
        }

        updateTime();
        const interval = window.setInterval(updateTime, 1000 * 60 * 60);

        return () => window.clearInterval(interval);
    }, [settings?.relationship_start_date]);

    return (
        <section className={styles.hero}>
            <div className={styles.inner}>
                {loading && !settings ? (
                    <div className={`skeleton ${styles.skeleton}`} aria-busy="true" />
                ) : (
                    <h1
                        className={styles.stack}
                        aria-label={`${time.years} ${time.years === 1 ? "ano" : "anos"}, ${time.months} ${time.months === 1 ? "mês" : "meses"} e ${time.days} ${time.days === 1 ? "dia" : "dias"}`}
                    >
                        <span className={styles.number}>{time.years}</span>
                        <span className={styles.unit}>{time.years === 1 ? "Ano" : "Anos"}</span>

                        <span className={styles.number}>{time.months}</span>
                        <span className={styles.unit}>{time.months === 1 ? "Mês" : "Meses"}</span>

                        <span className={styles.number}>{time.days}</span>
                        <span className={styles.unit}>{time.days === 1 ? "Dia" : "Dias"}</span>
                    </h1>
                )}
            </div>
        </section>
    );
};
