import { usePokemonList } from "../hooks/usePokemonList.js";
import PokemonCard from "./PokemonCard.jsx";
import { LoadingState, ErrorState } from "./StateMessages.jsx";

function PokemonList({ searchQuery = "" }) {
  // 24 pokémons (4 a mais que o mínimo pedido) para a grade fechar
  // de forma mais organizada nas telas maiores.
  const { pokemons, loading, error } = usePokemonList(24);

  if (loading) {
    return <LoadingState message="Carregando a Pokédex..." />;
  }

  if (error) {
    return (
      <ErrorState
        message={error}
        onRetry={() => window.location.reload()}
      />
    );
  }

  // Filtra a lista já carregada pelo nome ou pelo número digitado na busca
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredPokemons = normalizedQuery
    ? pokemons.filter(
        (p) =>
          p.name.toLowerCase().includes(normalizedQuery) ||
          String(p.id).includes(normalizedQuery)
      )
    : pokemons;

  return (
    <section className="pokemon-list-container">
      {filteredPokemons.length === 0 ? (
        <p className="empty-message">
          Nenhum pokémon encontrado para "{searchQuery}".
        </p>
      ) : (
        <div className="pokemon-grid">
          {filteredPokemons.map((pokemon) => (
            <PokemonCard key={pokemon.id} pokemon={pokemon} />
          ))}
        </div>
      )}
    </section>
  );
}

export default PokemonList;
