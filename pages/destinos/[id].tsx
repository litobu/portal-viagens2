import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import Layout from "../../components/Layout";
import styles from "../../styles/DetalheDestino.module.css";
import Link from "next/link";
import { destinos, getDestinoById, type Destino } from "@/data/destinos";

type Props = { destino: Destino };

export default function DetalheDestino({ destino }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <Layout>
      <div className={styles.container}>
        <h2>{destino.nome}</h2>
        <img className={styles.hero} src={destino.imagem} alt={destino.nome} />
        <p className={styles.content}>{destino.descricao}</p>
        <Link href="/destinos" className={styles.back}>← Voltar</Link>
      </div>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = destinos.map((d) => ({ params: { id: d.id } }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const id = (params?.id as string) || "";
  const destino = getDestinoById(id);
  if (!destino) { return { notFound: true }; }
  return { props: { destino } };
};
