import { useAuth } from "@/hooks/useAuth";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { useEffect, useState, type SubmitEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./Login.module.css";

export const Login = () => {
    const [accessKey, setAccessKey] = useState("");
    const [showKey, setShowKey] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const navigate = useNavigate();
    const { isAuthenticated, signInWithKey } = useAuth();

    useEffect(() => {
        if (isAuthenticated) {
            navigate("/dashboard", { replace: true });
        }
    }, [isAuthenticated, navigate]);

    async function handleLogin(e: SubmitEvent) {
        e.preventDefault();
        setError(null);
        setIsSubmitting(true);

        const res = await signInWithKey(accessKey);

        if (res.error) {
            setError(res.error);
            setIsSubmitting(false);
        } else {
            navigate("/dashboard", { replace: true });
        }
    }

    return (
        <main className={styles.container}>
            <div className={styles.card}>
                <header className={styles.header}>
                    <h1 className={styles.brand}>A Nossa Jornada</h1>
                    <p className={styles.subtitle}>Digite a chave de acesso para entrar no painel.</p>
                </header>

                {error && <div className="alert-error">{error}</div>}

                <form className={styles.form} onSubmit={handleLogin}>
                    <div className={styles.form_group}>
                        <label htmlFor="accessKey" className="form-label">
                            Chave de acesso
                        </label>
                        <div className={styles.input_wrap}>
                            <input
                                id="accessKey"
                                name="accessKey"
                                type={showKey ? "text" : "password"}
                                value={accessKey}
                                onChange={(e) => setAccessKey(e.target.value)}
                                className={`form-input ${styles.password_input}`}
                                placeholder="Digite sua chave…"
                                autoComplete="current-password"
                                spellCheck={false}
                                required
                            />
                            <button
                                type="button"
                                className={styles.toggle_btn}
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

                    <button type="submit" className="btn btn-primary" disabled={isSubmitting || !accessKey.trim()}>
                        {isSubmitting ? "Entrando…" : "Entrar"}
                    </button>
                </form>

                <Link to="/" className={styles.back_link}>
                    <ArrowLeft size={14} aria-hidden="true" />
                    <span>Voltar para o site</span>
                </Link>
            </div>
        </main>
    );
};
