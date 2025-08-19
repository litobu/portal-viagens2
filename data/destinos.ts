export type Destino = {
  id: string;
  nome: string;
  imagem: string;
  descricao: string;
};

export const destinos: Destino[] = [
  { id: "paris", nome: "Paris", imagem: "/paris.jpg", descricao: "Cidade Luz, lar da Torre Eiffel e do Louvre." },
  { id: "tokyo", nome: "Tóquio", imagem: "/tokyo.jpg", descricao: "Capital do Japão, alta tecnologia e cultura milenar." },
  { id: "rio", nome: "Rio de Janeiro", imagem: "/rio.jpg", descricao: "Cristo Redentor, Pão de Açúcar e praias famosas." },
  { id: "newyork", nome: "Nova York", imagem: "/newyork.jpg", descricao: "Times Square, Broadway e a Estátua da Liberdade." }
];

export function getDestinoById(id: string): Destino | undefined {
  return destinos.find((d) => d.id === id);
}
