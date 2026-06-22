import { Link } from "react-router-dom";
import { getCardBackground } from "../utils/typeColors.js";
import TypeBadge from "./TypeBadge.jsx";

function PokemonCard({ pokemon }) {
  const primaryType = pokemon.types[0];
  const backgroundColor = getCardBackground(primaryType);
  const paddedId = String(pokemon.id).padStart(3, "0");

  return (
    <Link to={`/pokemon/${pokemon.id}`} className="pokemon-card-link">
      <article className="pokemon-card">
        <div className="pokemon-card-image" style={{ backgroundColor }}>
          <img src={pokemon.sprite} alt={pokemon.name} loading="lazy" />
        </div>

        <div className="pokemon-card-info">
          <span className="pokemon-card-number">n: {paddedId}</span>

          <div className="pokemon-card-bottom-row">
            <span className="pokemon-card-name">
              {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
            </span>

            <div className="pokemon-card-types">
              {pokemon.types.map((type) => (
                <TypeBadge key={type} type={type} />
              ))}
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default PokemonCard;
