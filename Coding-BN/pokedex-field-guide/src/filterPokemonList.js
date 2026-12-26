export function filterPokemonList(list=[], name, type, sort) {
    const text = name.trim().toLowerCase();
    const normalizedType = type === "All Types" ? "" : type;
    const isAllTypes =
        !normalizedType || normalizedType === "all types" || normalizedType === "all";
    
    const filtered = list
    .filter(pokemon => {
        const pokemonId = String(pokemon.id ?? "");
        const nameMatches = String(pokemon.name ?? "").toLowerCase().includes(text);
        
        const pokemonTypes = Array.isArray(pokemon.types)
      ? pokemon.types
          .map((entry) =>
            typeof entry === "string" ? entry : entry?.type?.name
          )
          .filter(Boolean)
          .map((t) => String(t).toLowerCase())
      : pokemon.type
        ? [String(pokemon.type).toLowerCase()]
        : [];
        const typeMatches = isAllTypes || pokemonTypes.includes(normalizedType);
        
        return nameMatches && typeMatches;
    });

    console.log(filtered.length);
    
    if (sort == "id"){
        return [...filtered].sort((a,b) => a.id - b.id)
    }else{
        return [...filtered].sort((a,b) => a.name.localeCompare(b.name));
    }
}