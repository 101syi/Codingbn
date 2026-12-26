const MASTERPOINT = "https://pokeapi.co/api/v2/pokemon";
const TYPEPOINT = "https://pokeapi.co/api/v2/type";
const SPECIESPOINT = "https://pokeapi.co/api/v2/pokemon-species";

export async function fetchAllPokemon(limit = 1300){
    const pokemon = await fetch(`${MASTERPOINT}?limit=${limit}&offset=0`);
    if (!pokemon.ok) throw new Error(`HTTP ${pokemon.status}`);
    const data = await pokemon.json();

    return data.results.map((item) => {
    const parts = item.url.split("/").filter(Boolean);
    const id = Number(parts[parts.length - 1]);
    return { id, name: item.name, url: item.url };
    })
}

export async function fetchPokemon(id) {
  if (!id) throw new Error("Missing Pokémon id");
  const normalized = String(id).trim().toLowerCase();
  const pokemon = await fetch(`${MASTERPOINT}/${encodeURIComponent(normalized)}/`);
  if (!pokemon.ok) throw new Error(`HTTP ${pokemon.status}`);
  return pokemon.json();
}

export async function fetchAllTypes(limit = 1300) {
  const pokemon_type = await fetch(`${TYPEPOINT}?limit=${limit}&offset=0`);
  if (!pokemon_type.ok) {
    throw new Error(`Failed to fetch types: ${pokemon_type.status} ${pokemon_type.statusText}`);
  }
  const data = await pokemon_type.json();

  return (data.results ?? []).map((item) => {
    const id = Number(item.url.split("/").filter(Boolean).pop());
    return {
      id,
      name: item.name,
      url: item.url,
    };
  });
}

export async function fetchPokemonByType(type) {
  const normalized = String(type).trim().toLowerCase();
  const res = await fetch(`${TYPEPOINT}/${encodeURIComponent(normalized)}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch type "${type}": ${res.status} ${res.statusText}`);
  }
  const data = await res.json();

  return ((data.pokemon ?? [])
      .map((entry) => Number(entry.pokemon?.url?.split("/").filter(Boolean).pop()))
      .filter((id) => Number.isFinite(id))
  );
}

export async function fetchPokemonBySpecies(id) {
  if (!id) throw new Error("Missing Pokémon id species");
  const pokemonSpecies = await fetch(`${SPECIESPOINT}/${encodeURIComponent(id)}/`);
  if (!pokemonSpecies.ok) throw new Error(`HTTP ${pokemonSpecies.status}`);
  return pokemonSpecies.json();
}
