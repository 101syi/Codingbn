import { useEffect, useState } from 'react';

import Header from './Header';
import Footer from './Footer';
import FilterPokemon from './FilterPokemon';
import CardDisplay from './CardDisplay';
import { fetchAllPokemon, fetchPokemonByType } from './pokemonAPI';
import { filterPokemonList } from './filterPokemonList';
import { readSavedTeam, toggleTeamMember } from "./pokemonLocalStore";

export default function HomePage() {
  const [searchRoster, setSearchRoster] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [typeIds, setTypeIds] = useState(null);
  const [typeLoading, setTypeLoading] = useState(false);

  const [page, setPage] = useState(0);
  const [inputSearch, setInputSearch] = useState("");
  const [selectType, setSelectType] = useState("All Types");
  const [selectSort, setSelectSort] = useState("id");
  const [viewMode, setViewMode] = useState("grid");

  const [teamIds, setTeamIds] = useState(() => readSavedTeam().teamIds);
  
  const displayCard = 288;
  const PAGE_SIZE = 12;
  
  useEffect(() => {
    let ignore = false;

    async function loadDetails() {
        setLoading(true);
        setError("");

        try {
            const pokemonList = await fetchAllPokemon(displayCard);
            if (ignore) return;

            setSearchRoster(pokemonList);
            // console.log("count", searchRoster.length, "sample:", pokemonList.url[0]);
            // console.log("keys:", pokemonList.url[0] ? Object.keys(pokemonList.url[0]) : []);
        } catch (err){
            console.error("HomePage fetch error:", err);
            if (!ignore) setError("Could not load Pokémon details.");
        }finally {
            if (!ignore) setLoading(false);
        }
    }
    loadDetails();
    return () => { ignore = true; };
  }, []);

  useEffect(() => {
    if (!selectType || selectType === 'All Types') {
      setTypeIds(null);
      setTypeLoading(false);
      return;
    }

    let ignore = false;

    async function loadTypeIds() {
      setTypeLoading(true);
      setError('');

      try {
        const ids = await fetchPokemonByType(selectType);
        if (!ignore) setTypeIds(ids);
      } catch (err) {
        console.error('HomePage type fetch error:', err);
        if (!ignore) {
          setTypeIds(new Set());
          setError('Could not load Pokémon for that type.');
        }
      } finally {
        if (!ignore) setTypeLoading(false);
      }
    }

    loadTypeIds();
    return () => {
      ignore = true;
    };
  }, [selectType]);

  const filterType =
  typeIds instanceof Set
    ? searchRoster.filter((pokemon) => typeIds.has(pokemon.id))
    : searchRoster;

  const filterRoster = filterPokemonList(filterType, inputSearch, "All Types", selectSort);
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

   const isBusy = loading || typeLoading;

  return (
    <main>
      <Header />
      
      <FilterPokemon 
      inputSearch={inputSearch} onSearchChange={value =>{setInputSearch(value); setPage(0)}} 
      selectType={selectType} onTypeChange={value =>{setSelectType(value); setPage(0)}}
      selectSort={selectSort} onSortChange={setSelectSort}
      onReset={resetFilter} 
      viewMode={viewMode} onViewChange={setViewMode}/>

      <p>Card Match {totalItems} of {searchRoster.length}</p>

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
            viewMode === "list" ? (
              <div
                key={pokemon.id}
                className="flex items-center justify-between gap-4 rounded-lg border p-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-sm text-muted-foreground w-12">#{pokemon.id}</span>
                  <span className="font-semibold capitalize truncate">{pokemon.name}</span>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleMember(pokemon.id)}
                    className={
                      teamIds.includes(pokemon.id)
                        ? "rounded-md bg-emerald-600 px-3 py-1 text-sm font-medium text-white"
                        : "rounded-md border px-3 py-1 text-sm font-medium"
                    }
                  >
                    {teamIds.includes(pokemon.id) ? "In Team" : "Add"}
                  </button>
                </div>
              </div>
            ) : (
              <CardDisplay 
                key={pokemon.id} 
                pokemon={pokemon} 
                selected={teamIds.includes(pokemon.id)} 
                onTeamToggle={handleToggleMember}
                showTeamButton/>
            )))}
            </section>
           <section>

          <nav aria-label="Pagination" className="flex items-center justify-between gap-4">
        <button
          type="button"
          disabled={page === 0}
          onClick={() => goToPage(page - 1)}
          className="rounded-md border px-4 py-2 text-sm font-medium disabled:opacity-50"
        >
          Previous 12
        </button>

        <span className="text-sm text-muted-foreground">
          Page {page + 1} of {totalPages} ({start + 1}–{Math.min(start + PAGE_SIZE, totalItems)} of {totalItems})
        </span>

        <button
          type="button"
          disabled={page >= totalPages - 1}
          onClick={() => goToPage(page + 1)}
          className="rounded-md border px-4 py-2 text-sm font-medium disabled:opacity-50"
        >
          Next 12
        </button>
      </nav>
       
      </section>

      <Footer />
    </main>
  )
}
