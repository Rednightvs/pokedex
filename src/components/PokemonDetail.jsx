import { useParams, useNavigate } from "react-router-dom";
import { usePokemonDetail } from "../hooks/usePokemonDetail.js";
import TypeBadge from "./TypeBadge.jsx";
import StatBar from "./StatBar.jsx";
import EvolutionChain from "./EvolutionChain.jsx";
import { LoadingState, ErrorState } from "./StateMessages.jsx";
import { getPanelBackground } from "../utils/typeColors.js";

function PokemonDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pokemon, evolutions, weaknesses, loading, error } =
    usePokemonDetail(id);

  if (loading) {
    return <LoadingState message="Carregando pokémon..." />;
  }

  if (error) {
    return (
      <ErrorState message={error} onRetry={() => navigate("/")} />
    );
  }

  if (!pokemon) return null;

  const paddedId = String(pokemon.id).padStart(3, "0");
  const panelColor = getPanelBackground(pokemon.types[0]);

  return (
    <section className="pokemon-detail-container">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Voltar
      </button>

      <div className="pokemon-detail-grid">
        <div className="pokemon-detail-left">
          <div className="pokemon-detail-types">
            <h3>Types</h3>
            <div className="pokemon-detail-types-list">
              {pokemon.types.map((type) => (
                <TypeBadge key={type} type={type} />
              ))}
            </div>
          </div>

          <img
            className="pokemon-detail-sprite"
            src={pokemon.sprite}
            alt={pokemon.name}
          />

          <div className="pokemon-detail-name-box">
            <h1>
              {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
            </h1>
            <span>n: {paddedId}</span>
            {pokemon.species && (
              <p className="pokemon-species">{pokemon.species}</p>
            )}
            <p className="pokemon-measurements">
              Altura: {pokemon.height} m &nbsp;|&nbsp; Peso: {pokemon.weight} kg
            </p>
          </div>
        </div>

        <div className="pokemon-detail-right" style={{ backgroundColor: panelColor }}>
          <EvolutionChain evolutions={evolutions} currentId={id} />

          <div className="stats-section">
            {pokemon.stats.map((stat) => (
              <StatBar
                key={stat.name}
                statName={stat.name}
                value={stat.value}
              />
            ))}
          </div>

          <div className="abilities-section">
            <h3>Abilities</h3>
            <div className="pill-list">
              {pokemon.abilities.map((ability) => (
                <span key={ability} className="ability-pill">
                  {ability.replace("-", " ")}
                </span>
              ))}
            </div>
          </div>

          <div className="weaknesses-section">
            <h3>Weaknesses</h3>
            <div className="pill-list">
              {weaknesses.length === 0 ? (
                <span>Nenhuma fraqueza notável</span>
              ) : (
                weaknesses.map((type) => <TypeBadge key={type} type={type} />)
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PokemonDetail;
