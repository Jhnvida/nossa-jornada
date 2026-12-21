import { Link } from "react-router-dom";
import styles from "./Home.module.css";
import { Chapters } from "./sections/Chapters";
import { Hero } from "./sections/Hero";
import { Kitchen } from "./sections/Kitchen";
import { Timeline } from "./sections/Timeline";

export const Home = () => {
    return (
        <div className={styles.page} id="top">
            <a href="#main-content" className="skip-link">
                Pular para o conteúdo
            </a>

            <header className={styles.header}>
                <div className={styles.header_inner}>
                    <a href="#top" className={styles.brand}>
                        A Nossa Jornada
                    </a>

                    <nav className={styles.nav} aria-label="Navegação principal">
                        <a href="#timeline" className={styles.nav_link}>
                            Momentos
                        </a>
                        <a href="#kitchen" className={styles.nav_link}>
                            Cozinha
                        </a>
                        <a href="#chapters" className={styles.nav_link}>
                            Planos
                        </a>
                        <Link to="/dashboard" className={styles.nav_link}>
                            Painel
                        </Link>
                    </nav>
                </div>
            </header>

            <main id="main-content" className={styles.main}>
                <Hero />
                <Timeline />
                <Kitchen />
                <Chapters />
            </main>

            <footer className={styles.footer}>
                <div className={styles.footer_inner}>
                    <span className={styles.footer_brand}>A Nossa Jornada</span>

                    <div className={styles.footer_links}>
                        <a
                            href="https://github.com/Jhnvida/our-journey"
                            target="_blank"
                            rel="noreferrer"
                            className={styles.footer_link}
                        >
                            GitHub
                        </a>
                        <Link to="/dashboard" className={styles.footer_link}>
                            Painel
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    );
};
