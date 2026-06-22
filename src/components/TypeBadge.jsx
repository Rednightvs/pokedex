import { getTypeColor, capitalize } from "../utils/typeColors.js";

function TypeBadge({ type }) {
  return (
    <span
      className="type-badge"
      style={{ backgroundColor: getTypeColor(type) }}
    >
      {capitalize(type)}
    </span>
  );
}

export default TypeBadge;
