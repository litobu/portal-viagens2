import styles from "../styles/CardDestino.module.css";
import Link from "next/link";

export default function CardDestino({ destino }) {
  return (
    <div className={styles.card}>
      <img className={styles.image} src={destino.imagem} alt={destino.nome} />
      <h3 className={styles.title}>{destino.nome}</h3>
      <Link href={`/destinos/${destino.id}`} className={styles.link}>
        Ver detalhes
      </Link>
    </div>
  );
}
