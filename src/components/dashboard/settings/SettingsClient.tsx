"use client";

import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { useAuth } from "@/hooks/supabase/useAuth";
import { useSettings } from "@/hooks/supabase/useSettings";
import { useToast } from "@/hooks/ui/useToast";
import { formatDate } from "@/utils/formatDate";
import { timeDiff } from "@/utils/timeDiff";
import { Eye, EyeOff } from "lucide-react";
import { useState, type FormEvent } from "react";

export const SettingsClient = () => {
    const { settings, loading, error, updateDate } = useSettings();
    const { updateKey } = useAuth();
    const { showToast } = useToast();

    const [draftDate, setDraftDate] = useState<string | null>(null);
    const [dateError, setDateError] = useState<string | null>(null);
    const [newKey, setNewKey] = useState<string>("");
    const [showKey, setShowKey] = useState(false);
    const [keyError, setKeyError] = useState<string | null>(null);
    const [isUpdatingKey, setIsUpdatingKey] = useState(false);

    const date = draftDate ?? settings?.relationship_start_date ?? "";
    const datePreview = date ? timeDiff(date) : null;

    async function handleSaveDate(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setDateError(null);

        if (!date) {
            setDateError("Selecione a data de início do relacionamento.");
            return;
        }

        await updateDate(date);
        setDraftDate(null);
        showToast("Data de início atualizada.");
    }

    async function handleUpdateKey(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setKeyError(null);

        if (!newKey.trim()) {
            setKeyError("Digite uma nova chave de acesso.");
            return;
        }

        setIsUpdatingKey(true);
        const res = await updateKey(newKey.trim());
        setIsUpdatingKey(false);

        if (res.error) {
            setKeyError(res.error);
        } else {
            setNewKey("");
            setShowKey(false);
            showToast("Chave de acesso atualizada.");
        }
    }

    return (
        <div className="flex w-full flex-col gap-6">
            <DashboardHeader title="Configurações" subtitle="Ajuste a data de início e a chave de acesso do painel." />

            {error && (
                <div className="flex items-center gap-2.5 rounded-sm border border-[#fecaca] bg-danger-subtle px-3.5 py-3 text-[13px] font-medium text-danger">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 items-start gap-5 min-[860px]:grid-cols-2">
                <form
                    className="flex flex-col gap-4.5 rounded-md border border-border bg-surface p-6"
                    onSubmit={handleSaveDate}
                >
                    <div className="flex flex-col gap-0.5">
                        <h2 className="font-heading text-[17px] font-medium tracking-[-0.015em] text-text">
                            Início do relacionamento
                        </h2>
                        <p className="text-[13.5px] text-text-secondary">
                            Usada para calcular o contador na página inicial.
                        </p>
                    </div>

                    {dateError && (
                        <div className="flex items-center gap-2.5 rounded-sm border border-[#fecaca] bg-danger-subtle px-3.5 py-3 text-[13px] font-medium text-danger">
                            {dateError}
                        </div>
                    )}

                    <div className="flex min-w-0 flex-col gap-1.5">
                        <label
                            className="mb-1.5 inline-block text-[13px] font-medium text-text"
                            htmlFor="relationship-date"
                        >
                            Data de início
                        </label>
                        <input
                            className="w-full rounded-sm border border-border bg-surface px-3 py-2.25 text-sm leading-normal text-text transition-colors duration-140 ease-out-smooth placeholder:text-text-muted hover:not-disabled:border-border-strong focus:border-text focus:outline-none disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-text-muted"
                            type="date"
                            id="relationship-date"
                            name="relationship_start_date"
                            value={date}
                            onChange={(e) => setDraftDate(e.target.value)}
                            disabled={loading}
                            required
                        />
                    </div>

                    {datePreview && (
                        <div className="flex flex-col gap-0.75 rounded-sm bg-bg px-4 py-3.5">
                            <strong className="font-heading text-base font-medium tabular-nums text-text">
                                {datePreview.years} {datePreview.years === 1 ? "ano" : "anos"}, {datePreview.months}{" "}
                                {datePreview.months === 1 ? "mês" : "meses"} e {datePreview.days}{" "}
                                {datePreview.days === 1 ? "dia" : "dias"}
                            </strong>
                            <span className="text-[12.5px] tabular-nums text-text-secondary">
                                Desde {formatDate(date)} — {datePreview.totalDays.toLocaleString("pt-BR")} dias
                            </span>
                        </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <button
                            type="submit"
                            className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-primary bg-primary px-4 text-[13.5px] font-medium leading-none text-on-primary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-primary-hover hover:not-disabled:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45"
                            disabled={loading}
                        >
                            {loading ? "Salvando…" : "Salvar data"}
                        </button>
                    </div>
                </form>

                <form
                    className="flex flex-col gap-4.5 rounded-md border border-border bg-surface p-6"
                    onSubmit={handleUpdateKey}
                >
                    <div className="flex flex-col gap-0.5">
                        <h2 className="font-heading text-[17px] font-medium tracking-[-0.015em] text-text">
                            Chave de acesso
                        </h2>
                        <p className="text-[13.5px] text-text-secondary">
                            Senha compartilhada para acessar o painel administrativo.
                        </p>
                    </div>

                    {keyError && (
                        <div className="flex items-center gap-2.5 rounded-sm border border-[#fecaca] bg-danger-subtle px-3.5 py-3 text-[13px] font-medium text-danger">
                            {keyError}
                        </div>
                    )}

                    <div className="flex min-w-0 flex-col gap-1.5">
                        <label
                            className="mb-1.5 inline-block text-[13px] font-medium text-text"
                            htmlFor="new-access-key"
                        >
                            Nova chave compartilhada
                        </label>
                        <div className="relative flex items-center">
                            <input
                                className="w-full rounded-sm border border-border bg-surface py-2.25 pr-10 pl-3 text-sm leading-normal text-text transition-colors duration-140 ease-out-smooth placeholder:text-text-muted hover:not-disabled:border-border-strong focus:border-text focus:outline-none disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-text-muted"
                                type={showKey ? "text" : "password"}
                                id="new-access-key"
                                name="new_access_key"
                                value={newKey}
                                onChange={(e) => setNewKey(e.target.value)}
                                placeholder="Digite a nova chave…"
                                autoComplete="new-password"
                                disabled={isUpdatingKey}
                            />
                            <button
                                type="button"
                                className="absolute right-1.5 flex h-7.5 w-7.5 cursor-pointer items-center justify-center border-0 bg-transparent text-text-muted transition-colors duration-140 ease-out-smooth hover:text-text"
                                onClick={() => setShowKey((prev) => !prev)}
                                aria-label={showKey ? "Ocultar chave" : "Mostrar chave"}
                            >
                                {showKey ? (
                                    <EyeOff size={16} aria-hidden="true" />
                                ) : (
                                    <Eye size={16} aria-hidden="true" />
                                )}
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <button
                            type="submit"
                            className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-primary bg-primary px-4 text-[13.5px] font-medium leading-none text-on-primary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-primary-hover hover:not-disabled:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45"
                            disabled={isUpdatingKey || !newKey.trim()}
                        >
                            {isUpdatingKey ? "Atualizando…" : "Atualizar chave"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
