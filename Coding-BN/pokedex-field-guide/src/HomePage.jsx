import { useEffect, useState } from 'react';

import Header from './Header';
import Footer from './Footer';
import FilterPokemon from './FilterPokemon';
import CardDisplay from './CardDisplay';
import { fetchAllPokemon, fetchPokemon } from './pokemonAPI';
import { filterPokemonList } from './filterPokemonList';
import { readSavedTeam, toggleTeamMember } from "./pokemonLocalStore";

export default function HomePage() {
  const [searchRoster, setSearchRoster] = useState([]);
  const [searchRosterType, setSearchRosterType] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(0);
  const [inputSearch, setInputSearch] = useState("");
  const [selectType, setSelectType] = useState("All Types");
  const [selectSort, setSelectSort] = useState("id");
  const [viewMode, setViewMode] = useState("grid");

  const [teamIds, setTeamIds] = useState(() => readSavedTeam().teamIds);
  
  const PAGE_SIZE = 12;

  const pokemonCache = {}; 

async function hydrateRosterTypes(roster, onProgress) {
  const list = Array.isArray(roster) ? roster : [];
  const hydrated = [];
  const BATCH_SIZE = 16; // polite concurrency for PokéAPI

  for (let i = 0; i < list.length; i += BATCH_SIZE) {
    const chunk = list.slice(i, i + BATCH_SIZE);

    const resolvedChunk = await Promise.all(
      chunk.map(async (entry) => {
        const id = entry.id;
        if (pokemonCache[id]) {
          return pokemonCache[id];
        }
        try {
          const full = await fetchPokemon(id);
          pokemonCache[id] = full;
          return full;
        } catch {
          return entry; 
        }
      })
    );

    for (let j = 0; j < resolvedChunk.length; j += 1) {
      hydrated.push(resolvedChunk[j]);
    }

    if (onProgress) {
      onProgress(hydrated.slice());
    }
  }

  return hydrated;
}
  
  useEffect(() => {
  let ignore = false;

  async function loadRosterAndTypes() {
    setLoading(true);
    setError("");

    try {
      const baseList = await fetchAllPokemon();
      if (ignore) return;

      setSearchRoster(baseList);
      setLoading(false);

      const hydrated = await hydrateRosterTypes(baseList, (partial) => {
        if (!ignore) {

          const byId = {};
          for (let i = 0; i < partial.length; i += 1) {
            byId[partial[i].id] = partial[i];
          }
          setSearchRoster((prev) =>
            prev.map((item) => byId[item.id] || item)
          );
        }
      });

      if (!ignore) {
        setSearchRoster(hydrated);
      }
    } catch (err) {
      console.error("HomePage fetch error:", err);
      if (!ignore) {
        setError("Could not load Pokémon details.");
        setLoading(false);
      }
    }
  }

  loadRosterAndTypes();
  return () => {
    ignore = true;
  };
}, []);

  const filterRoster = filterPokemonList(searchRoster, inputSearch, selectType, selectSort);
  const totalItems = filterRoster.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const start = safePage * PAGE_SIZE;
  const pageItems = filterRoster.slice(start, start + PAGE_SIZE);

  function resetFilter() {
    setInputSearch("");
    setSelectType("All Types");
    setSelectSort("id");
    setPage(0);
  }
  function handleToggleMember(pokemonId, nextTeamIds) {
    if (Array.isArray(nextTeamIds)) {
      setTeamIds(nextTeamIds);
      return;
    }
    const next = toggleTeamMember(pokemonId);
    setTeamIds(next.teamIds);
  }
  function goToPage(nextPage) {
    const clamped = Math.min(Math.max(nextPage, 0), totalPages - 1);
    setPage(clamped);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function getPokemonTypeNames(pokemon) {
  const rawTypes = Array.isArray(pokemon?.types) ? pokemon.types : [];
  const names = [];

  for (let i = 0; i < rawTypes.length; i += 1) {
    const entry = rawTypes[i];
    const name =
      typeof entry === "string" ? entry : entry?.type?.name;
    if (name) {
      names.push(name.toLowerCase());
    }
  }

  return names;
}

   const isBusy = loading;

  return (
    <main>
      <Header />
      
      <div className='mt-20'>
      <FilterPokemon 
      inputSearch={inputSearch} onSearchChange={value =>{setInputSearch(value); setPage(0)}} 
      selectType={selectType} onTypeChange={value =>{setSelectType(value); setPage(0)}}
      selectSort={selectSort} onSortChange={setSelectSort}
      onReset={resetFilter} 
      viewMode={viewMode} onViewChange={setViewMode}/>

      <p>Card Match {totalItems} of {searchRoster.length}</p>

      <nav aria-label="Pagination" className="flex items-center justify-between gap-4">
        <button
          type="button"
          disabled={page === 0}
          onClick={() => goToPage(page - 1)}
          className="rounded-md border px-4 py-2 text-xl font-medium disabled:opacity-50 dark:text-white"
        >
          {`<`}
        </button>

        <span className="text-sm text-muted-foreground dark:text-white">
          Page {page + 1} of {totalPages} ({start + 1}–{Math.min(start + PAGE_SIZE, totalItems)} of {totalItems})
        </span>

        <button
          type="button"
          disabled={page >= totalPages - 1}
          onClick={() => goToPage(page + 1)}
          className="rounded-md border px-4 py-2 text-xl font-medium disabled:opacity-50 dark:text-white"
        >
          {`>`}
        </button>
      </nav>

      <section title='Pokemon List' 
        className={ viewMode === "list"? "flex flex-col gap-4"
            : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"}>
         {isBusy ? (
            "Loading..."
          ) : error ? (
          error
          ) : totalItems == 0 ? (
            "No Pokemon"
          ):(
          pageItems.map((pokemon) =>
              <CardDisplay 
                key={pokemon.id} 
                pokemon={pokemon} 
                selected={teamIds.includes(pokemon.id)} 
                onTeamToggle={handleToggleMember}
                showDetailButton
                showTeamButton
                viewMode={viewMode}/>
            ))
            }
            </section>
           <section>

          
       
      </section>
            </div>
      <Footer />
    </main>
  )
}
