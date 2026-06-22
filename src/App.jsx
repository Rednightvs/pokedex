import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import PokemonList from "./components/PokemonList.jsx";
import PokemonDetail from "./components/PokemonDetail.jsx";

function App() {
  // Estado de busca fica aqui (no componente pai) para poder ser
  // compartilhado entre o Header (campo de input) e a PokemonList (filtro).
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="app">
      <Header onFilter={setSearchQuery} />
      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={<PokemonList searchQuery={searchQuery} />}
          />
          <Route path="/pokemon/:id" element={<PokemonDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
