import Layout from "../components/Layout";
import styles from "../styles/Home.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <Layout>
      <div className={styles.home}>
        <h2>Bem-vindo ao Portal de Viagens</h2>
        <p className={styles.lead}>
          Descubra os destinos turísticos mais incríveis do mundo com informações e imagens exclusivas.
        </p>
        <Link href="/destinos" className="btn">Ver Destinos</Link>
      </div>
    </Layout>
  );
}
