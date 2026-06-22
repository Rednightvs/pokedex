import { Link } from "react-router-dom";
import TypeBadge from "./TypeBadge.jsx";

function EvolutionChain({ evolutions, currentId }) {
  if (!evolutions || evolutions.length === 0) return null;

  return (
    <div className="evolution-chain">
      <h2>Evolutions</h2>
      <div className="evolution-row">
        {evolutions.map((evo, index) => (
          <div className="evolution-step" key={evo.id}>
            <Link
              to={`/pokemon/${evo.id}`}
              className={`evolution-item ${
                evo.id === Number(currentId) ? "evolution-item-active" : ""
              }`}
            >
              <img src={evo.sprite} alt={evo.name} />
              <span className="evolution-name">
                {evo.name.charAt(0).toUpperCase() + evo.name.slice(1)}
              </span>
              <div className="evolution-types">
                {evo.types.map((t) => (
                  <TypeBadge key={t} type={t} />
                ))}
              </div>
            </Link>

            {index < evolutions.length - 1 && (
              <span className="evolution-arrow" aria-hidden="true">
                →
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default EvolutionChain;
