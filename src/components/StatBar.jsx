const STAT_LABELS = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Atk",
  "special-defense": "Sp. Def",
  speed: "Speed",
};

// Maior valor de status razoável para normalizar a barra (0-100%).
// A maioria dos status base de pokémon fica entre 1 e 255.
const MAX_STAT_VALUE = 255;

function StatBar({ statName, value }) {
  const label = STAT_LABELS[statName] || statName;
  const percentage = Math.min(100, (value / MAX_STAT_VALUE) * 100);

  let barColor = "#6FCB6F";
  if (value < 50) barColor = "#E0544A";
  else if (value < 90) barColor = "#E8C93A";

  return (
    <div className="stat-bar">
      <span className="stat-bar-label">
        {label}: {value}
      </span>
      <div className="stat-bar-track">
        <div
          className="stat-bar-fill"
          style={{ width: `${percentage}%`, backgroundColor: barColor }}
        />
      </div>
    </div>
  );
}

export default StatBar;
