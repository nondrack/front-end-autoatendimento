import { Link } from "react-router-dom";
import styles from "../components/Home.module.css";

export function Home() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link to="/" className={styles.brand} aria-label="Mercado, início">
          <span className={styles.brandIcon} aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path
                d="M5 11h22l-2 17H7L5 11Z"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path
                d="m11 12 5-8 5 8M12 17v6m8-6v6"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className={styles.brandName}>mercado<span>+</span></span>
        </Link>

        <span className={styles.kioskStatus}>
          <span className={styles.statusDot} />
          Autoatendimento
        </span>
      </header>

      <section className={styles.hero} aria-labelledby="welcome-title">
        <div className={styles.content}>
          <p className={styles.eyebrow}>Mais praticidade para você</p>
          <h1 id="welcome-title">
            Suas compras,
            <br />
            <span>no seu ritmo.</span>
          </h1>
          <p className={styles.description}>
            Passe suas compras com tranquilidade e finalize tudo por aqui.
            É simples, rápido e seguro.
          </p>

          <Link to="/InformarCPF" className={styles.startButton}>
            Começar compra
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12h14m-6-6 6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
          <p className={styles.buttonHint}>Toque no botão para iniciar</p>
        </div>

        <div className={styles.illustration} aria-hidden="true">
          <div className={styles.orbit} />
          <div className={styles.sparkle}>✦</div>
          <div className={`${styles.fruit} ${styles.fruitOne}`} />
          <div className={`${styles.fruit} ${styles.fruitTwo}`} />
          <div className={`${styles.fruit} ${styles.fruitThree}`} />
          <div className={styles.basket}>
            <div className={styles.basketItems}>
              <span className={styles.leaf} />
              <span className={styles.carrot} />
              <span className={styles.apple} />
              <span className={styles.lemon} />
            </div>
            <svg viewBox="0 0 260 180" fill="none">
              <path
                d="M27 59h206l-19 105H46L27 59Z"
                fill="currentColor"
                fillOpacity=".1"
                stroke="currentColor"
                strokeWidth="9"
                strokeLinejoin="round"
              />
              <path
                d="m76 63 17 96m91-96-17 96M31 91h198m-190 39h174"
                stroke="currentColor"
                strokeWidth="7"
                strokeLinecap="round"
                strokeOpacity=".75"
              />
              <path
                d="m82 59 22-38c12-20 42-20 54 0l22 38"
                stroke="currentColor"
                strokeWidth="9"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className={styles.freshBadge}>
            <span>✓</span>
            Do seu jeito
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>Bem-vindo ao mercado+</span>
        <span className={styles.footerDivider} />
        <span>Estamos aqui para ajudar</span>
      </footer>
    </main>
  );
}
