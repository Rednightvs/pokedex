// Mapa de cores oficiais (aprox.) para cada tipo de pokémon.
// Usado tanto para a cor de fundo dos cards quanto para os badges de tipo.
export const TYPE_COLORS = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};

// Cor de fundo "card" (mais suave/escura para contraste com texto branco),
// inspirada na referência do Figma (verde-água para grass, vermelho para fire,
// azul para water, etc.)
export const CARD_BACKGROUNDS = {
  normal: "#A8A878",
  fire: "#E0654A",
  water: "#5F7FBF",
  electric: "#E8C93A",
  grass: "#4FAE9E",
  ice: "#8AD3D1",
  fighting: "#B0432E",
  poison: "#9B4FA8",
  ground: "#D9B768",
  flying: "#8FA8E8",
  psychic: "#E85C8A",
  bug: "#9FB52C",
  rock: "#B6A136",
  ghost: "#5E4B8B",
  dragon: "#6F5CE0",
  dark: "#5B4A3C",
  steel: "#9AA3B5",
  fairy: "#E0A0C0",
};

// Cor de fundo do painel direito da tela de detalhe (Evolutions/Stats/
// Abilities/Weaknesses). São tons escuros e saturados (para manter o
// texto branco legível), na mesma família de cor de cada tipo —
// ex: grass = verde escuro, fire = laranja escuro, water = azul escuro.
export const PANEL_BACKGROUNDS = {
  normal: "#6b6b54",
  fire: "#b3461f",
  water: "#2b4c8c",
  electric: "#8a6d0a",
  grass: "#1b5e51",
  ice: "#2f7a78",
  fighting: "#7a2420",
  poison: "#6a2d6e",
  ground: "#8a6a2a",
  flying: "#4a4a8a",
  psychic: "#8a1f4a",
  bug: "#5a6b14",
  rock: "#6b5a1f",
  ghost: "#3d2f5e",
  dragon: "#3d2f8a",
  dark: "#2b211a",
  steel: "#4a4f5e",
  fairy: "#8a4060",
};

export function getPanelBackground(type) {
  return PANEL_BACKGROUNDS[type] || "#1b5e51";
}

export function getTypeColor(type) {
  return TYPE_COLORS[type] || "#777777";
}

export function getCardBackground(type) {
  return CARD_BACKGROUNDS[type] || "#888888";
}

// Capitaliza a primeira letra (a PokeAPI retorna os tipos em minúsculo, ex: "grass")
export function capitalize(text) {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
}
