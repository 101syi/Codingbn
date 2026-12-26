function matchesType(pokemon, normalizedType) {
  if (!normalizedType || normalizedType === "all types" || normalizedType === "all") {
    return true;
  }

  const rawTypes = Array.isArray(pokemon?.types) ? pokemon.types : [];
  for (let i = 0; i < rawTypes.length; i += 1) {
    const entry = rawTypes[i];
    const typeName =
      typeof entry === "string" ? entry : entry?.type?.name;

    if (typeof typeName === "string" && typeName.toLowerCase() === normalizedType) {
      return true;
    }
  }

  return false;
}

export function filterPokemonList(list, inputSearch = "", selectType = "All Types", selectSort = "id") {
  const items = Array.isArray(list) ? list : [];
  const normalizedQuery = String(inputSearch || "").trim().toLowerCase();
  const normalizedType = String(selectType || "").trim().toLowerCase();

  const filtered = [];

  for (let i = 0; i < items.length; i += 1) {
    const pokemon = items[i];
    const nameMatch =
      !normalizedQuery ||
      String(pokemon?.name || "").toLowerCase().includes(normalizedQuery) ||
      String(pokemon?.id ?? "").includes(normalizedQuery);

    if (nameMatch && matchesType(pokemon, normalizedType)) {
      filtered.push(pokemon);
    }
  }
  console.log("filter", filtered);

  const sorted = filtered.slice();
  if (selectSort === "nameAZ") {
    sorted.sort((a, b) => String(a?.name).localeCompare(String(b?.name)));
  } 
  if (selectSort === "nameZA") {
    sorted.sort((a, b) => String(b?.name).localeCompare(String(a?.name)));
  }
  if (selectSort === "idMinMax") {
    sorted.sort((a, b) => Number(a?.id) - Number(b?.id));
  }
  if (selectSort === "idMaxMin") {
    sorted.sort((a, b) => Number(b?.id) - Number(a?.id));
  }

  return sorted;
}
