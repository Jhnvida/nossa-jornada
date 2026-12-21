import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { useAuth } from "@/hooks/useAuth";
import { useSettings } from "@/hooks/useSettings";
import { useToast } from "@/hooks/useToast";
import adminStyles from "@/styles/admin.module.css";
import { formatDate } from "@/utils/formatDate";
import { timeDiff } from "@/utils/timeDiff";
import { Eye, EyeOff } from "lucide-react";
import { useEffect, useState, type SubmitEvent } from "react";
import styles from "./Settings.module.css";

export const Settings = () => {
    const { settings, loading, error, updateDate } = useSettings();
    const { updateKey } = useAuth();
    const { showToast } = useToast();

    const [date, setDate] = useState<string>("");
    const [dateError, setDateError] = useState<string | null>(null);
    const [newKey, setNewKey] = useState<string>("");
    const [showKey, setShowKey] = useState(false);
    const [keyError, setKeyError] = useState<string | null>(null);
    const [isUpdatingKey, setIsUpdatingKey] = useState(false);

    useEffect(() => {
        if (settings?.relationship_start_date) {
            setDate(settings.relationship_start_date);
        }
    }, [settings]);

    const datePreview = date ? timeDiff(date) : null;

    async function handleSaveDate(e: SubmitEvent) {
        e.preventDefault();
        setDateError(null);

        if (!date) {
            setDateError("Selecione a data de início do relacionamento.");
            return;
        }

        await updateDate(date);
        showToast("Data de início atualizada.");
    }

    async function handleUpdateKey(e: SubmitEvent) {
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
        <div className={adminStyles.container}>
            <DashboardHeader title="Configurações" subtitle="Ajuste a data de início e a chave de acesso do painel." />

            {error && <div className="alert-error">{error}</div>}

            <div className={styles.grid}>
                <form className={adminStyles.surface_card} onSubmit={handleSaveDate}>
                    <div className={adminStyles.card_heading}>
                        <h2 className={adminStyles.card_title}>Início do relacionamento</h2>
                        <p className={adminStyles.card_description}>
                            Usada para calcular o contador na página inicial.
                        </p>
                    </div>

                    {dateError && <div className="alert-error">{dateError}</div>}

                    <div className={adminStyles.form_group}>
                        <label className="form-label" htmlFor="relationship-date">
                            Data de início
                        </label>
                        <input
                            className="form-input"
                            type="date"
                            id="relationship-date"
                            name="relationship_start_date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            disabled={loading}
                            required
                        />
                    </div>

                    {datePreview && (
                        <div className={styles.preview_box}>
                            <strong className={styles.preview_value}>
                                {datePreview.years} {datePreview.years === 1 ? "ano" : "anos"}, {datePreview.months}{" "}
                                {datePreview.months === 1 ? "mês" : "meses"} e {datePreview.days}{" "}
                                {datePreview.days === 1 ? "dia" : "dias"}
                            </strong>
                            <span className={styles.preview_meta}>
                                Desde {formatDate(date)} — {datePreview.totalDays.toLocaleString("pt-BR")} dias
                            </span>
                        </div>
                    )}

                    <div className={adminStyles.form_actions}>
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? "Salvando…" : "Salvar data"}
                        </button>
                    </div>
                </form>

                <form className={adminStyles.surface_card} onSubmit={handleUpdateKey}>
                    <div className={adminStyles.card_heading}>
                        <h2 className={adminStyles.card_title}>Chave de acesso</h2>
                        <p className={adminStyles.card_description}>
                            Senha compartilhada para acessar o painel administrativo.
                        </p>
                    </div>

                    {keyError && <div className="alert-error">{keyError}</div>}

                    <div className={adminStyles.form_group}>
                        <label className="form-label" htmlFor="new-access-key">
                            Nova chave compartilhada
                        </label>
                        <div className={styles.password_wrap}>
                            <input
                                className={`form-input ${styles.password_input}`}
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
                                className={styles.toggle_visibility}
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

                    <div className={adminStyles.form_actions}>
                        <button type="submit" className="btn btn-primary" disabled={isUpdatingKey || !newKey.trim()}>
                            {isUpdatingKey ? "Atualizando…" : "Atualizar chave"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
