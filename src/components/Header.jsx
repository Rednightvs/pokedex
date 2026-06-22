import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Header({ onFilter }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function handleChange(e) {
    const value = e.target.value;
    setQuery(value);
    // filtra ao vivo os 20 pokémons já carregados na tela de listagem
    if (onFilter) onFilter(value);
  }

  // Busca QUALQUER pokémon (não apenas os 20 carregados na lista).
  // Como a PokeAPI aceita tanto nome quanto número, basta navegar para
  // /pokemon/<o que foi digitado> — a tela de detalhe busca os dados
  // direto na API, então funciona para qualquer um dos +1000 pokémons.
  function handleSearch() {
    const value = query.trim().toLowerCase();
    if (value === "") return;
    navigate(`/pokemon/${value}`);
  }

  // Clicar no título "POKÉDEX" limpa a busca (tanto o texto digitado
  // quanto o filtro aplicado na lista) e volta pra Home mostrando
  // todos os pokémons novamente.
  function handleLogoClick() {
    setQuery("");
    if (onFilter) onFilter("");
  }

  return (
    <header className="header">
      <div className="header-logo">
        <Link to="/" className="logo-link" onClick={handleLogoClick}>
          <h1>POKÉDEX</h1>
        </Link>
        <span className="pokeball-icon" aria-hidden="true" />
      </div>

      <div className="search-bar">
        <span className="search-icon" aria-hidden="true">
          🔍
        </span>
        <input
          type="text"
          placeholder="Digite o nome ou id do pokémon"
          value={query}
          onChange={handleChange}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <button
          className="swap-button"
          onClick={handleSearch}
          aria-label="Buscar pokémon"
          title="Buscar qualquer pokémon pelo nome ou número"
        >
          🔍
        </button>
      </div>

      <div className="header-right">
        <Link to="/" className="home-link" onClick={handleLogoClick}>
          Home
        </Link>
        <div className="pokedex-device" aria-hidden="true" />
      </div>
    </header>
  );
}

export default Header;

