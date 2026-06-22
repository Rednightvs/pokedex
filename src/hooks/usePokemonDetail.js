import { useEffect, useState } from "react";

const POKEAPI_BASE = "https://pokeapi.co/api/v2";

// Percorre a cadeia de evolução (estrutura em árvore retornada pela PokeAPI)
// e devolve uma lista linear simples: [especie1, especie2, especie3, ...]
// Caso exista ramificação (ex: Eevee), seguimos apenas o primeiro caminho,
// suficiente para o propósito visual desta tela.
function flattenEvolutionChain(chainNode) {
  const result = [];
  let current = chainNode;

  while (current) {
    result.push(current.species.name);
    current = current.evolves_to?.[0] || null;
  }

  return result;
}

/**
 * Hook customizado responsável por buscar todos os dados necessários para a
 * tela de detalhe de um pokémon: informações básicas, stats, habilidades,
 * cadeia de evolução e fraquezas (calculadas a partir dos tipos).
 */
export function usePokemonDetail(idOrName) {
  const [pokemon, setPokemon] = useState(null);
  const [evolutions, setEvolutions] = useState([]);
  const [weaknesses, setWeaknesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchDetail() {
      setLoading(true);
      setError(null);

      try {
        // 1) Dados principais do pokémon
        const pokeRes = await fetch(`${POKEAPI_BASE}/pokemon/${idOrName}`);
        if (!pokeRes.ok) {
          throw new Error("Pokémon não encontrado.");
        }
        const pokeData = await pokeRes.json();

        // 2) Dados da espécie (necessário para chegar na cadeia de evolução)
        const speciesRes = await fetch(pokeData.species.url);
        if (!speciesRes.ok) {
          throw new Error("Não foi possível carregar a espécie do pokémon.");
        }
        const speciesData = await speciesRes.json();

        // 3) Cadeia de evolução
        const evoRes = await fetch(speciesData.evolution_chain.url);
        if (!evoRes.ok) {
          throw new Error("Não foi possível carregar as evoluções.");
        }
        const evoData = await evoRes.json();
        const evolutionNames = flattenEvolutionChain(evoData.chain);

        // busca dados resumidos (sprite, número, tipos) de cada espécie da evolução
        const evolutionDetails = await Promise.all(
          evolutionNames.map(async (name) => {
            const res = await fetch(`${POKEAPI_BASE}/pokemon/${name}`);
            const data = await res.json();
            return {
              id: data.id,
              name: data.name,
              types: data.types.map((t) => t.type.name),
              sprite:
                data.sprites.other?.["official-artwork"]?.front_default ||
                data.sprites.front_default,
            };
          })
        );

        // 4) Fraquezas: para cada tipo do pokémon, busca de quais tipos ele
        // recebe dano dobrado (double_damage_from) e une tudo sem repetir
        const typeNames = pokeData.types.map((t) => t.type.name);
        const typeResponses = await Promise.all(
          typeNames.map((typeName) =>
            fetch(`${POKEAPI_BASE}/type/${typeName}`).then((r) => r.json())
          )
        );

        const weaknessSet = new Set();
        typeResponses.forEach((typeInfo) => {
          typeInfo.damage_relations.double_damage_from.forEach((t) =>
            weaknessSet.add(t.name)
          );
        });

        if (isMounted) {
          setPokemon({
            id: pokeData.id,
            name: pokeData.name,
            types: typeNames,
            height: pokeData.height / 10, // decímetros -> metros
            weight: pokeData.weight / 10, // hectogramas -> kg
            sprite:
              pokeData.sprites.other?.["official-artwork"]?.front_default ||
              pokeData.sprites.front_default,
            abilities: pokeData.abilities.map((a) => a.ability.name),
            stats: pokeData.stats.map((s) => ({
              name: s.stat.name,
              value: s.base_stat,
            })),
            species: speciesData.genera.find((g) => g.language.name === "en")
              ?.genus,
          });
          setEvolutions(evolutionDetails);
          setWeaknesses(Array.from(weaknessSet));
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Erro inesperado ao buscar o pokémon.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchDetail();

    return () => {
      isMounted = false;
    };
  }, [idOrName]);

  return { pokemon, evolutions, weaknesses, loading, error };
}
