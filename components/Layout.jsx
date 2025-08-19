import styles from "../styles/Layout.module.css";
import Link from "next/link";

export default function Layout({ children }) {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={`container ${styles.headerInner}`}>
          <div className={styles.brand}>🌍 Portal de Viagens</div>
          <nav className={styles.nav}>
            <Link href="/">Home</Link>
            <Link href="/destinos">Destinos</Link>
          </nav>
        </div>
      </header>
      <main className={`container ${styles.main}`}>{children}</main>
      <footer className={styles.footer}>
        <div className="container">© {new Date().getFullYear()} Portal de Viagens</div>
      </footer>
    </div>
  );
}
