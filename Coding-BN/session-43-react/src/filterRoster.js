export function filterRoster(roster, query, type, sort) {
    const text = query.trim().toLowerCase();

    const filtered = roster
    .filter(pokemon => {
        const nameMatches = String(pokemon.name ?? "").toLowerCase().includes(text);
        const typeMatches = type === "All" || pokemon.type === type;
        return nameMatches && typeMatches;
    });

    console.log(filtered.length);
    
    
    if (sort == "Pokedex Number"){
        return [...filtered].sort((a,b) => a.id - b.id);
    }else{
        return [...filtered].sort((a,b) => a.name.localeCompare(b.name));
    }
}