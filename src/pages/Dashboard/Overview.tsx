import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { useChapters } from "@/hooks/useChapters";
import { useEvents } from "@/hooks/useEvents";
import { useGallery } from "@/hooks/useGallery";
import { useRecipes } from "@/hooks/useRecipes";
import { useSettings } from "@/hooks/useSettings";
import { useToast } from "@/hooks/useToast";
import type { Chapter } from "@/types";
import { formatDate } from "@/utils/formatDate";
import { timeDiff } from "@/utils/timeDiff";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import styles from "./Overview.module.css";

export const Overview = () => {
    const { events, loading: eventsLoading } = useEvents();
    const { recipes, loading: recipesLoading } = useRecipes();
    const { chapters, updateChapter, loading: chaptersLoading } = useChapters();
    const { images, loading: galleryLoading } = useGallery();
    const { settings } = useSettings();
    const { showToast } = useToast();

    const completedChapters = chapters.filter((c) => c.status === "concluido").length;
    const pendingChapters = chapters.filter((c) => c.status === "pendente");

    const recentEvents = [...events].reverse().slice(0, 4);
    const recentRecipes = [...recipes].reverse().slice(0, 3);
    const recentPhotos = images.slice(0, 6);

    const relationshipSubtitle = (() => {
        if (!settings?.relationship_start_date) {
            return "Resumo do conteúdo de A Nossa Jornada";
        }
        const diff = timeDiff(settings.relationship_start_date);
        const startLabel = formatDate(settings.relationship_start_date);
        return `${diff.years}a ${diff.months}m ${diff.days}d juntos — desde ${startLabel}`;
    })();

    async function handleQuickToggleChapter(chapter: Chapter) {
        const nextStatus = chapter.status === "concluido" ? "pendente" : "concluido";
        await updateChapter(chapter.id, { status: nextStatus });
        showToast(
            nextStatus === "concluido" ? `“${chapter.title}” marcado como concluído.` : `“${chapter.title}” reaberto.`,
        );
    }

    return (
        <div className={styles.container}>
            <DashboardHeader title="Visão Geral" subtitle={relationshipSubtitle} />

            <section className={styles.summary_strip} aria-label="Resumo">
                <Link to="/dashboard/timeline" className={styles.summary_item}>
                    <span className={styles.summary_label}>Momentos</span>
                    <strong className={styles.summary_value}>
                        {eventsLoading && events.length === 0 ? (
                            "—"
                        ) : (
                            <AnimatedNumber value={events.length} duration={0.7} />
                        )}
                    </strong>
                </Link>

                <Link to="/dashboard/recipes" className={styles.summary_item}>
                    <span className={styles.summary_label}>Receitas</span>
                    <strong className={styles.summary_value}>
                        {recipesLoading && recipes.length === 0 ? (
                            "—"
                        ) : (
                            <AnimatedNumber value={recipes.length} duration={0.7} />
                        )}
                    </strong>
                </Link>

                <Link to="/dashboard/chapters" className={styles.summary_item}>
                    <span className={styles.summary_label}>Planos concluídos</span>
                    <strong className={styles.summary_value}>
                        {chaptersLoading && chapters.length === 0 ? (
                            "—"
                        ) : (
                            <>
                                <AnimatedNumber value={completedChapters} duration={0.7} />/{chapters.length}
                            </>
                        )}
                    </strong>
                </Link>

                <Link to="/dashboard/gallery" className={styles.summary_item}>
                    <span className={styles.summary_label}>Fotos</span>
                    <strong className={styles.summary_value}>
                        {galleryLoading && images.length === 0 ? (
                            "—"
                        ) : (
                            <AnimatedNumber value={images.length} duration={0.7} />
                        )}
                    </strong>
                </Link>
            </section>

            <div className={styles.grid}>
                <div className={styles.col}>
                    <section className={styles.section}>
                        <div className={styles.section_head}>
                            <h2 className={styles.section_title}>Momentos recentes</h2>
                            <Link to="/dashboard/timeline" className={styles.section_link}>
                                Ver todos
                                <ArrowRight size={13} aria-hidden="true" />
                            </Link>
                        </div>

                        {recentEvents.length === 0 ? (
                            <p className={styles.empty_line}>
                                Nenhum momento cadastrado.{" "}
                                <Link to="/dashboard/timeline" className={styles.inline_link}>
                                    Adicionar momento
                                </Link>
                            </p>
                        ) : (
                            <ul className={styles.list}>
                                {recentEvents.map((event) => (
                                    <li key={event.id} className={styles.row}>
                                        {event.image_url ? (
                                            <img src={event.image_url} alt="" className={styles.thumb} loading="lazy" />
                                        ) : (
                                            <div className={styles.thumb_empty} aria-hidden="true" />
                                        )}
                                        <div className={styles.row_info}>
                                            <span className={styles.row_title}>{event.title}</span>
                                            <span className={styles.row_meta}>{formatDate(event.date)}</span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>

                    <section className={styles.section}>
                        <div className={styles.section_head}>
                            <h2 className={styles.section_title}>Planos pendentes</h2>
                            <Link to="/dashboard/chapters" className={styles.section_link}>
                                Gerenciar
                                <ArrowRight size={13} aria-hidden="true" />
                            </Link>
                        </div>

                        {pendingChapters.length === 0 ? (
                            <p className={styles.empty_line}>
                                {chapters.length > 0
                                    ? "Todos os planos foram concluídos."
                                    : "Nenhum plano cadastrado ainda."}
                            </p>
                        ) : (
                            <ul className={styles.list}>
                                {pendingChapters.slice(0, 5).map((chapter) => (
                                    <li key={chapter.id} className={styles.check_row}>
                                        <button
                                            type="button"
                                            className={styles.check_btn}
                                            onClick={() => handleQuickToggleChapter(chapter)}
                                            disabled={chaptersLoading}
                                            aria-label={`Marcar “${chapter.title}” como concluído`}
                                        >
                                            <Check size={12} aria-hidden="true" />
                                        </button>
                                        <span className={styles.row_title}>{chapter.title}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                </div>

                <div className={styles.col}>
                    <section className={styles.section}>
                        <div className={styles.section_head}>
                            <h2 className={styles.section_title}>Receitas recentes</h2>
                            <Link to="/dashboard/recipes" className={styles.section_link}>
                                Ver todas
                                <ArrowRight size={13} aria-hidden="true" />
                            </Link>
                        </div>

                        {recentRecipes.length === 0 ? (
                            <p className={styles.empty_line}>
                                Nenhuma receita salva.{" "}
                                <Link to="/dashboard/recipes" className={styles.inline_link}>
                                    Adicionar receita
                                </Link>
                            </p>
                        ) : (
                            <ul className={styles.list}>
                                {recentRecipes.map((recipe) => (
                                    <li key={recipe.id} className={styles.row}>
                                        {recipe.image_url ? (
                                            <img
                                                src={recipe.image_url}
                                                alt=""
                                                className={styles.thumb}
                                                loading="lazy"
                                            />
                                        ) : (
                                            <div className={styles.thumb_empty} aria-hidden="true" />
                                        )}
                                        <div className={styles.row_info}>
                                            <span className={styles.row_title}>{recipe.title}</span>
                                            <span className={styles.row_meta}>
                                                {recipe.ingredients.length}{" "}
                                                {recipe.ingredients.length === 1 ? "ingrediente" : "ingredientes"}
                                            </span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>

                    <section className={styles.section}>
                        <div className={styles.section_head}>
                            <h2 className={styles.section_title}>Galeria</h2>
                            <Link to="/dashboard/gallery" className={styles.section_link}>
                                Abrir galeria
                                <ArrowRight size={13} aria-hidden="true" />
                            </Link>
                        </div>

                        {recentPhotos.length === 0 ? (
                            <p className={styles.empty_line}>
                                Nenhuma foto enviada.{" "}
                                <Link to="/dashboard/gallery" className={styles.inline_link}>
                                    Enviar foto
                                </Link>
                            </p>
                        ) : (
                            <div className={styles.photo_grid}>
                                {recentPhotos.map((photo) => (
                                    <Link key={photo.name} to="/dashboard/gallery" className={styles.photo_tile}>
                                        <img src={photo.url} alt="" loading="lazy" />
                                    </Link>
                                ))}
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
};
