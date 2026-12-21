import { SectionHeader } from "@/components/ui/SectionHeader";
import { useChapters } from "@/hooks/useChapters";
import { Check } from "lucide-react";
import styles from "./Chapters.module.css";

export const Chapters = () => {
    const { chapters } = useChapters();
    if (!chapters || chapters.length === 0) return null;

    const completedCount = chapters.filter((c) => c.status === "concluido").length;

    return (
        <section className={styles.chapters_section} id="chapters">
            <div className={styles.section_inner}>
                <div className={styles.top_row}>
                    <SectionHeader title="Planos" />
                    <span className={styles.counter}>
                        {completedCount} de {chapters.length} concluídos
                    </span>
                </div>

                <ul className={styles.list}>
                    {chapters.map((chapter) => {
                        const isCompleted = chapter.status === "concluido";

                        return (
                            <li
                                key={chapter.id}
                                className={`${styles.item} ${isCompleted ? styles.item_done : ""}`}
                            >
                                <span
                                    className={`${styles.check} ${isCompleted ? styles.check_done : ""}`}
                                    aria-hidden="true"
                                >
                                    {isCompleted && <Check size={12} strokeWidth={2.5} />}
                                </span>

                                <span className={styles.title}>{chapter.title}</span>

                                <span className={styles.status}>
                                    {isCompleted ? "Concluído" : "Pendente"}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
};
