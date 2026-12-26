import { useEffect, useState } from 'react';

import Header from './Header';
import Footer from './Footer';
import CardDisplay from './CardDisplay';
import { fetchAllPokemon } from './pokemonAPI';

export default function FieldGuidePage({ teamIds = [], toggleMember = () => {} }) {
  const [searchRoster, setSearchRoster] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(0);
  
  const displayCard = 144;
  const PAGE_SIZE = 12;

  const totalItems = searchRoster.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const start = page * PAGE_SIZE;
  const pageItems = searchRoster.slice(start, start + PAGE_SIZE);
  
  useEffect(() => {
    let ignore = false;

    async function loadDetails() {
        setLoading(true);
        setError("");

        try {
            const pokemonList = await fetchAllPokemon(displayCard);
            if (ignore) return;

            setSearchRoster(pokemonList);
            console.log(`count ${pokemonList.length}`);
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

  function goToPage(nextPage) {
    const clamped = Math.min(Math.max(nextPage, 0), totalPages - 1);
    setPage(clamped);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main>
      <Header />
      
      <section title='Pokemon List' className='mt-15 '>
           {loading ? (
            "Loading..."
            ) : error ? (
            error
            ) : totalItems == 0 ? (
            "No Pokemon"
            ):(
        <>
        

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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr">
        {pageItems.map((pokemon) => (
          <CardDisplay
            key={pokemon.id}
            pokemon={pokemon}
            selected={teamIds.includes(pokemon.id)}
            onTeamToggle={toggleMember}
            showTeamButton={false}
          />
        ))}
      </div>
      </>
            )
          }
         
      </section>
       
    
      
      <Footer />
    </main>
  )
}
