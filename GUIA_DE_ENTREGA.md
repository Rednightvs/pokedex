# Guia passo a passo — Pokédex React

Este guia explica, **na ordem certa**, como montar o projeto do zero (caso
você prefira copiar/colar manualmente) e como rodá-lo, enviá-lo ao GitHub e
conferir os critérios do trabalho.

---

## 1. Pré-requisitos

- Instale o **Node.js** (versão 18+): https://nodejs.org/
- Tenha uma conta no **GitHub** (para a entrega).
- Editor recomendado: **VS Code**.

---

## 2. Criando a base do projeto

Se você for usar o ZIP que te entreguei, pule para o **passo 3**.

Se quiser criar do zero com o Vite:

```bash
npm create vite@latest pokedex -- --template react
cd pokedex
npm install
npm install react-router-dom
```

Isso já cria `package.json`, `index.html`, `vite.config.js` e a pasta `src/`.
Depois, basta **substituir** o conteúdo de cada arquivo pelos códigos que te
entreguei, seguindo a tabela abaixo.

---

## 3. Onde colar cada arquivo

Estrutura final esperada (dentro da pasta `pokedex/`):

| Arquivo a colar | Caminho no projeto |
|---|---|
| `package.json` | `pokedex/package.json` |
| `vite.config.js` | `pokedex/vite.config.js` |
| `index.html` | `pokedex/index.html` |
| `pokeball.svg` | `pokedex/public/pokeball.svg` |
| `main.jsx` | `pokedex/src/main.jsx` |
| `App.jsx` | `pokedex/src/App.jsx` |
| `index.css` | `pokedex/src/styles/index.css` |
| `typeColors.js` | `pokedex/src/utils/typeColors.js` |
| `usePokemonList.js` | `pokedex/src/hooks/usePokemonList.js` |
| `usePokemonDetail.js` | `pokedex/src/hooks/usePokemonDetail.js` |
| `Header.jsx` | `pokedex/src/components/Header.jsx` |
| `PokemonList.jsx` | `pokedex/src/components/PokemonList.jsx` |
| `PokemonCard.jsx` | `pokedex/src/components/PokemonCard.jsx` |
| `TypeBadge.jsx` | `pokedex/src/components/TypeBadge.jsx` |
| `StatBar.jsx` | `pokedex/src/components/StatBar.jsx` |
| `EvolutionChain.jsx` | `pokedex/src/components/EvolutionChain.jsx` |
| `PokemonDetail.jsx` | `pokedex/src/components/PokemonDetail.jsx` |
| `StateMessages.jsx` | `pokedex/src/components/StateMessages.jsx` |
| `README.md` | `pokedex/README.md` |
| `.gitignore` | `pokedex/.gitignore` |

> 💡 Se você já baixou o ZIP que te entreguei, essa estrutura já está pronta
> — não precisa recriar nada, é só extrair e seguir o passo 4.

### Como cada peça se conecta (resumo da arquitetura)

```
main.jsx
  └─ App.jsx (define as rotas "/" e "/pokemon/:id")
       ├─ Header.jsx (logo, busca, link Home) — aparece em todas as telas
       ├─ Rota "/" → PokemonList.jsx
       │     └─ usePokemonList.js  → busca os 20 pokémons na PokeAPI
       │     └─ PokemonCard.jsx (um para cada pokémon)
       │           └─ TypeBadge.jsx
       └─ Rota "/pokemon/:id" → PokemonDetail.jsx
             └─ usePokemonDetail.js → busca pokémon + evoluções + fraquezas
             └─ EvolutionChain.jsx
             └─ StatBar.jsx (uma para cada status)
             └─ TypeBadge.jsx
```

- **`hooks/`** = toda a lógica de `fetch`, `useState` e `useEffect` fica
  isolada aqui (exigido nos requisitos técnicos: "uso de hook customizado
  para isolar a lógica de requisição").
- **`components/`** = só cuidam de exibir os dados (responsabilidade
  separada, conforme pedido em "aplicação deve ser componentizada").
- **`utils/typeColors.js`** = mapa de cores reaproveitado tanto nos cards
  quanto na tela de detalhe.

---

## 4. Rodando o projeto

Dentro da pasta `pokedex`:

```bash
npm install
npm run dev
```

Abra o link mostrado no terminal (algo como `http://localhost:5173`).

- A tela inicial mostra os 20 pokémons.
- Clique em qualquer card → vai para a tela de detalhe.
- Use o botão "← Voltar" ou o link "Home" para retornar à lista.

---

## 5. Conferindo os requisitos do trabalho (checklist)

- [x] **Listagem dos 20 primeiros pokémons** com sprite, nome, número e tipos
      — card colorido conforme o tipo primário (`usePokemonList.js` +
      `PokemonCard.jsx`).
- [x] **Tela de detalhe** com sprite grande, nome, número, tipos, espécie,
      altura, peso, habilidades e stats em barra (`usePokemonDetail.js` +
      `PokemonDetail.jsx` + `StatBar.jsx`).
- [x] **Navegação** entre lista e detalhe, com volta (`react-router-dom`,
      botão "Voltar" e link "Home").
- [x] **Loading e erro** tratados em ambas as telas
      (`StateMessages.jsx`, usado em `PokemonList` e `PokemonDetail`).
- [x] **Componentização** (pasta `components/`) e **hooks customizados**
      (pasta `hooks/`) usando `useState` + `useEffect`.
- [x] **Fetch API** (não usa `axios`, só `fetch` nativo).
- [x] **README.md** na raiz com instruções de instalação.

---

## 6. Enviando para o GitHub

```bash
cd pokedex
git init
git add .
git commit -m "Projeto Pokédex - React + PokeAPI"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/pokedex-react.git
git push -u origin main
```

Depois, copie o link do repositório (ex:
`https://github.com/SEU-USUARIO/pokedex-react`) e envie no ambiente virtual
da disciplina, conforme pedido no guia (até 23h59 do dia 23/06/2026).

> ⚠️ Confira se o repositório está **público**, ou o professor não
> conseguirá acessá-lo.

---

## 7. Ideias de criatividade (opcional, mas pontua bem)

O guia do trabalho menciona que criatividade na adaptação do layout é
considerada positivamente. Algumas ideias fáceis de aplicar em cima do que
já foi entregue:

- Adicionar um efeito de "shiny" (clicar em um botão e trocar o sprite
  normal pelo sprite shiny da PokeAPI, disponível em
  `sprites.other['official-artwork'].front_shiny` — quando existir).
- Adicionar paginação ou botão "carregar mais 20" usando o mesmo hook
  `usePokemonList`, alterando o parâmetro `limit`/`offset`.
- Animação de transição ao trocar de pokémon na tela de detalhe.
