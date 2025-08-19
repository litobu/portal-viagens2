# 🌍 Portal de Viagens (Next.js - Pages Router + TypeScript)

Portal simples de viagens feito com **Next.js**, aplicando:
- Rotas baseadas em arquivos (`pages/`)
- **Rota dinâmica** (`pages/destinos/[id].tsx`) com `getStaticPaths`/`getStaticProps`
- Componentes reutilizáveis (`Layout`, `CardDestino`)
- Estilização com **CSS Modules**
- **Dados centralizados** em `data/destinos.ts` (com tipos)

## ✅ Requisitos atendidos
- Home (`/`) com apresentação e link para destinos
- Listagem em `/destinos` (mínimo de 4 destinos)
- Página de detalhes para cada destino com rota dinâmica
- CSS Modules e boas práticas de UI (cores, espaçamento, tipografia)
- TypeScript habilitado e dados centralizados

## ▶️ Como rodar
```bash
npm install
npm run dev
# abra http://localhost:3000
```

## 🗂️ Estrutura
```
components/
  CardDestino.jsx
  Layout.jsx
data/
  destinos.ts
pages/
  _app.tsx
  index.tsx
  destinos/
    index.tsx
    [id].tsx
public/
  paris.jpg, tokyo.jpg, rio.jpg, newyork.jpg
styles/
  *.module.css
  globals.css
```
