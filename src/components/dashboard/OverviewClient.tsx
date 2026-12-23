"use client";

import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { useChapters } from "@/hooks/supabase/useChapters";
import { useEvents } from "@/hooks/supabase/useEvents";
import { useGallery } from "@/hooks/supabase/useGallery";
import { useRecipes } from "@/hooks/supabase/useRecipes";
import { useSettings } from "@/hooks/supabase/useSettings";
import { useToast } from "@/hooks/ui/useToast";
import type { Chapter } from "@/types";
import { formatDate } from "@/utils/formatDate";
import { timeDiff } from "@/utils/timeDiff";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

const summaryItemClass =
    "flex flex-col gap-1 border-b border-border pt-3.5 pr-4 pb-4.5 pl-0 [&:nth-child(n+3)]:border-b-0 min-[900px]:border-r min-[900px]:border-b-0 min-[900px]:px-6 min-[900px]:pt-0 min-[900px]:pb-5 min-[900px]:first:pl-0 min-[900px]:last:border-r-0 min-[900px]:last:pr-0";

const sectionLinkClass =
    "inline-flex shrink-0 items-center gap-1.25 text-[13px] text-text-secondary transition-colors duration-140 ease-out-smooth hover:text-text";

export const OverviewClient = () => {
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
        <div className="flex w-full flex-col gap-8">
            <DashboardHeader title="Visão Geral" subtitle={relationshipSubtitle} />

            <section className="grid grid-cols-2 border-b border-border min-[900px]:grid-cols-4" aria-label="Resumo">
                <Link href="/dashboard/timeline" className={summaryItemClass}>
                    <span className="text-[13px] text-text-muted">Momentos</span>
                    <strong className="font-heading text-[28px] font-medium tabular-nums leading-[1.1] tracking-tight text-text">
                        {eventsLoading && events.length === 0 ? (
                            "—"
                        ) : (
                            <AnimatedNumber value={events.length} duration={0.7} />
                        )}
                    </strong>
                </Link>

                <Link href="/dashboard/recipes" className={summaryItemClass}>
                    <span className="text-[13px] text-text-muted">Receitas</span>
                    <strong className="font-heading text-[28px] font-medium tabular-nums leading-[1.1] tracking-tight text-text">
                        {recipesLoading && recipes.length === 0 ? (
                            "—"
                        ) : (
                            <AnimatedNumber value={recipes.length} duration={0.7} />
                        )}
                    </strong>
                </Link>

                <Link href="/dashboard/chapters" className={summaryItemClass}>
                    <span className="text-[13px] text-text-muted">Planos concluídos</span>
                    <strong className="font-heading text-[28px] font-medium tabular-nums leading-[1.1] tracking-tight text-text">
                        {chaptersLoading && chapters.length === 0 ? (
                            "—"
                        ) : (
                            <>
                                <AnimatedNumber value={completedChapters} duration={0.7} />/{chapters.length}
                            </>
                        )}
                    </strong>
                </Link>

                <Link href="/dashboard/gallery" className={summaryItemClass}>
                    <span className="text-[13px] text-text-muted">Fotos</span>
                    <strong className="font-heading text-[28px] font-medium tabular-nums leading-[1.1] tracking-tight text-text">
                        {galleryLoading && images.length === 0 ? (
                            "—"
                        ) : (
                            <AnimatedNumber value={images.length} duration={0.7} />
                        )}
                    </strong>
                </Link>
            </section>

            <div className="grid grid-cols-1 items-start gap-9 min-[900px]:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] min-[900px]:gap-12">
                <div className="flex min-w-0 flex-col gap-9">
                    <section className="flex flex-col gap-3.5">
                        <div className="flex items-baseline justify-between gap-3 border-b border-border pb-2.5">
                            <h2 className="font-heading text-base font-medium tracking-[-0.015em] text-text">
                                Momentos recentes
                            </h2>
                            <Link href="/dashboard/timeline" className={sectionLinkClass}>
                                Ver todos
                                <ArrowRight size={13} aria-hidden="true" />
                            </Link>
                        </div>

                        {recentEvents.length === 0 ? (
                            <p className="py-3 text-[13.5px] text-text-secondary">
                                Nenhum momento cadastrado.{" "}
                                <Link href="/dashboard/timeline" className="text-text underline underline-offset-[3px]">
                                    Adicionar momento
                                </Link>
                            </p>
                        ) : (
                            <ul className="flex list-none flex-col">
                                {recentEvents.map((event) => (
                                    <li
                                        key={event.id}
                                        className="flex items-center gap-3 border-b border-border py-2.5 first:pt-0.5"
                                    >
                                        {event.image_url ? (
                                            <img
                                                src={event.image_url}
                                                alt=""
                                                className="h-9 w-12 shrink-0 bg-surface-subtle object-cover"
                                                loading="lazy"
                                            />
                                        ) : (
                                            <div
                                                className="h-9 w-12 shrink-0 border border-border bg-surface"
                                                aria-hidden="true"
                                            />
                                        )}
                                        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                                            <span className="truncate text-sm font-medium text-text">
                                                {event.title}
                                            </span>
                                            <span className="text-[12.5px] tabular-nums text-text-muted">
                                                {formatDate(event.date)}
                                            </span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>

                    <section className="flex flex-col gap-3.5">
                        <div className="flex items-baseline justify-between gap-3 border-b border-border pb-2.5">
                            <h2 className="font-heading text-base font-medium tracking-[-0.015em] text-text">
                                Planos pendentes
                            </h2>
                            <Link href="/dashboard/chapters" className={sectionLinkClass}>
                                Gerenciar
                                <ArrowRight size={13} aria-hidden="true" />
                            </Link>
                        </div>

                        {pendingChapters.length === 0 ? (
                            <p className="py-3 text-[13.5px] text-text-secondary">
                                {chapters.length > 0
                                    ? "Todos os planos foram concluídos."
                                    : "Nenhum plano cadastrado ainda."}
                            </p>
                        ) : (
                            <ul className="flex list-none flex-col">
                                {pendingChapters.slice(0, 5).map((chapter) => (
                                    <li
                                        key={chapter.id}
                                        className="flex items-center gap-3 border-b border-border py-2.5"
                                    >
                                        <button
                                            type="button"
                                            className="flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-border-strong bg-surface text-transparent transition-[border-color,color] duration-140 ease-out-smooth hover:border-text hover:text-text"
                                            onClick={() => handleQuickToggleChapter(chapter)}
                                            disabled={chaptersLoading}
                                            aria-label={`Marcar “${chapter.title}” como concluído`}
                                        >
                                            <Check size={12} aria-hidden="true" />
                                        </button>
                                        <span className="truncate text-sm font-medium text-text">{chapter.title}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                </div>

                <div className="flex min-w-0 flex-col gap-9">
                    <section className="flex flex-col gap-3.5">
                        <div className="flex items-baseline justify-between gap-3 border-b border-border pb-2.5">
                            <h2 className="font-heading text-base font-medium tracking-[-0.015em] text-text">
                                Receitas recentes
                            </h2>
                            <Link href="/dashboard/recipes" className={sectionLinkClass}>
                                Ver todas
                                <ArrowRight size={13} aria-hidden="true" />
                            </Link>
                        </div>

                        {recentRecipes.length === 0 ? (
                            <p className="py-3 text-[13.5px] text-text-secondary">
                                Nenhuma receita salva.{" "}
                                <Link href="/dashboard/recipes" className="text-text underline underline-offset-[3px]">
                                    Adicionar receita
                                </Link>
                            </p>
                        ) : (
                            <ul className="flex list-none flex-col">
                                {recentRecipes.map((recipe) => (
                                    <li
                                        key={recipe.id}
                                        className="flex items-center gap-3 border-b border-border py-2.5 first:pt-0.5"
                                    >
                                        {recipe.image_url ? (
                                            <img
                                                src={recipe.image_url}
                                                alt=""
                                                className="h-9 w-12 shrink-0 bg-surface-subtle object-cover"
                                                loading="lazy"
                                            />
                                        ) : (
                                            <div
                                                className="h-9 w-12 shrink-0 border border-border bg-surface"
                                                aria-hidden="true"
                                            />
                                        )}
                                        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                                            <span className="truncate text-sm font-medium text-text">
                                                {recipe.title}
                                            </span>
                                            <span className="text-[12.5px] tabular-nums text-text-muted">
                                                {recipe.ingredients.length}{" "}
                                                {recipe.ingredients.length === 1 ? "ingrediente" : "ingredientes"}
                                            </span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>

                    <section className="flex flex-col gap-3.5">
                        <div className="flex items-baseline justify-between gap-3 border-b border-border pb-2.5">
                            <h2 className="font-heading text-base font-medium tracking-[-0.015em] text-text">
                                Galeria
                            </h2>
                            <Link href="/dashboard/gallery" className={sectionLinkClass}>
                                Abrir galeria
                                <ArrowRight size={13} aria-hidden="true" />
                            </Link>
                        </div>

                        {recentPhotos.length === 0 ? (
                            <p className="py-3 text-[13.5px] text-text-secondary">
                                Nenhuma foto enviada.{" "}
                                <Link href="/dashboard/gallery" className="text-text underline underline-offset-[3px]">
                                    Enviar foto
                                </Link>
                            </p>
                        ) : (
                            <div className="grid grid-cols-3 gap-2">
                                {recentPhotos.map((photo) => (
                                    <Link
                                        key={photo.name}
                                        href="/dashboard/gallery"
                                        className="group block aspect-square overflow-hidden bg-surface-subtle"
                                    >
                                        <img
                                            src={photo.url}
                                            alt=""
                                            className="block h-full w-full object-cover transition-opacity duration-140 ease-out-smooth group-hover:opacity-85"
                                            loading="lazy"
                                        />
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
