import { useEffect, useState } from "react";

const POKEAPI_BASE = "https://pokeapi.co/api/v2";

/**
 * Hook customizado responsável por buscar os primeiros N pokémons na PokeAPI.
 * Isola toda a lógica de requisição (Fetch API) e expõe apenas o estado
 * (lista, carregando, erro) para o componente que o consome.
 *
 * @param {number} limit - quantidade de pokémons a carregar (padrão: 20)
 */
export function usePokemonList(limit = 20) {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // controla se o componente ainda está montado, evitando setState
    // em componente desmontado caso o usuário navegue rápido
    let isMounted = true;

    async function fetchPokemons() {
      setLoading(true);
      setError(null);

      try {
        // 1) Busca a lista básica (nome + url) dos primeiros N pokémons
        const listResponse = await fetch(
          `${POKEAPI_BASE}/pokemon?limit=${limit}&offset=0`
        );

        if (!listResponse.ok) {
          throw new Error("Não foi possível carregar a lista de pokémons.");
        }

        const listData = await listResponse.json();

        // 2) Para cada pokémon da lista, busca os detalhes (sprite, tipos, número)
        const detailedPokemons = await Promise.all(
          listData.results.map(async (item) => {
            const res = await fetch(item.url);
            if (!res.ok) {
              throw new Error(`Erro ao carregar dados de ${item.name}.`);
            }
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

        // garante que a lista final fique ordenada por número da pokédex
        detailedPokemons.sort((a, b) => a.id - b.id);

        if (isMounted) {
          setPokemons(detailedPokemons);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Erro inesperado ao buscar pokémons.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchPokemons();

    return () => {
      isMounted = false;
    };
  }, [limit]);

  return { pokemons, loading, error };
}
