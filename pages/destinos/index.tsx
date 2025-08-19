import Layout from "../../components/Layout";
import CardDestino from "../../components/CardDestino";
import styles from "../../styles/Destinos.module.css";
import { destinos } from "@/data/destinos";

export default function Destinos() {
  return (
    <Layout>
      <h2>Destinos Turísticos</h2>
      <div className={styles.grid}>
        {destinos.map((d) => (
          <CardDestino key={d.id} destino={d} />
        ))}
      </div>
    </Layout>
  );
}
