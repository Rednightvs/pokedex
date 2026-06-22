# Pokédex React

Aplicação web que consome a [PokeAPI](https://pokeapi.co/docs/v2) para exibir
os primeiros 24 pokémons em uma tela de listagem (com sprite, nome, número e
tipos) e uma tela de detalhe (com evoluções, status base, habilidades e
fraquezas), construída com **React + Vite**.

## ✨ Funcionalidades

- Tela de listagem com os 24 primeiros pokémons da Pokédex (mínimo de 20 exigido pelo trabalho).
- Card colorido de acordo com o tipo primário do pokémon.
- Busca por nome ou número diretamente na lista carregada.
- Tela de detalhe acessada ao clicar em um card, exibindo:
  - sprite em tamanho maior, nome, número, tipos e espécie;
  - altura e peso;
  - cadeia de evoluções (com navegação entre elas);
  - status base (HP, Attack, Defense, Sp. Atk, Sp. Def, Speed) em barras
    de progresso visuais;
  - habilidades;
  - fraquezas (calculadas a partir dos tipos do pokémon).
- Navegação entre lista e detalhe (com botão "Voltar" e link "Home").
- Tratamento de estados de **loading** e **erro** nas requisições à API.

## 🛠️ Tecnologias

- [React](https://react.dev/) (hooks `useState` e `useEffect`)
- [React Router DOM](https://reactrouter.com/) (navegação entre telas)
- [Vite](https://vitejs.dev/) (bundler/dev server)
- [PokeAPI](https://pokeapi.co/docs/v2) (dados consumidos via `fetch`)
- CSS puro (sem framework), seguindo o layout de referência do Figma

## 📁 Estrutura do projeto

```
pokedex/
├── public/
│   └── pokeball.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx           # topo: logo, busca, link Home
│   │   ├── PokemonList.jsx      # tela de listagem
│   │   ├── PokemonCard.jsx      # card individual da lista
│   │   ├── PokemonDetail.jsx    # tela de detalhe
│   │   ├── EvolutionChain.jsx   # bloco de evoluções
│   │   ├── StatBar.jsx          # barra de progresso de status
│   │   ├── TypeBadge.jsx        # selo colorido de tipo
│   │   └── StateMessages.jsx    # componentes de loading/erro
│   ├── hooks/
│   │   ├── usePokemonList.js    # hook customizado: busca a lista
│   │   └── usePokemonDetail.js  # hook customizado: busca o detalhe
│   ├── utils/
│   │   └── typeColors.js        # mapa de cores por tipo
│   ├── styles/
│   │   └── index.css            # estilos globais
│   ├── App.jsx                  # define as rotas
│   └── main.jsx                 # ponto de entrada da aplicação
├── index.html
├── package.json
└── vite.config.js
```

## ▶️ Como instalar e rodar localmente

**Pré-requisito:** ter o [Node.js](https://nodejs.org/) instalado (versão 18
ou superior). Para verificar, rode no terminal:

```bash
node -v
```

### Passo a passo

1. Clone este repositório (ou baixe o ZIP e extraia):

   ```bash
   git clone <URL-DO-SEU-REPOSITORIO>
   cd pokedex
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Rode o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Abra o endereço mostrado no terminal (normalmente
   [http://localhost:5173](http://localhost:5173)) no navegador.

### Outros comandos úteis

```bash
npm run build     # gera a versão de produção na pasta dist/
npm run preview   # serve a build de produção localmente
```

## 🌐 Sobre a API

Todos os dados (lista de pokémons, detalhes, cadeia de evolução e
fraquezas por tipo) são obtidos em tempo real da PokeAPI pública, que não
exige cadastro nem chave de API:
<https://pokeapi.co/docs/v2>

## 📌 Observações

- O layout segue como referência o design fornecido em Figma (telas de
  listagem e detalhe), com adaptações de criatividade no estilo visual.
- O projeto é componentizado, com hooks customizados isolando a lógica de
  requisição (`usePokemonList` e `usePokemonDetail`), conforme exigido nos
  requisitos técnicos do trabalho.
