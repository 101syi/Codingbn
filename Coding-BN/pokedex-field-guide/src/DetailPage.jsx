import { useEffect, useState } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import { fetchPokemon, fetchPokemonBySpecies } from "./pokemonAPI";
import { readSavedTeam, toggleTeamMember } from './pokemonLocalStore';
import { Button } from '../@/components/ui/button';

import Header from './Header';
import Footer from './Footer';
import CardDisplay from './CardDisplay';

export default function DetailPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [species, setSpecies] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [teamIds, setTeamIds] = useState(() => readSavedTeam().teamIds);
  
  useEffect(() => {
      const cleanId = String(id ?? "").replace(/^:/, "").trim();
      if (!cleanId) {
        setError("Invalid Pokémon ID.");
        setLoading(false);
        return;
      }

      let ignore = false;

      async function loadDetails() {
          setLoading(true);
          setError("");

          try {
              const pokemon = await fetchPokemon(cleanId);
              const pokemonSpecies = await fetchPokemonBySpecies(cleanId);
              if (ignore) return;

              setData(pokemon);
              setSpecies(pokemonSpecies);
              console.log("data", data);
              console.log("data", species);
          } catch (err) {
              if (!ignore) setError("Could not load Pokémon details.");
          }finally {
              if (!ignore) setLoading(false);
          }
      }
      loadDetails();
      return () => { ignore = true; };
  }, [id]);

  const types = (data?.types ?? []).map((entry) => entry.type?.name).filter(Boolean);
  const stats = data?.stats ?? [];
  const abilities = (data?.abilities ?? []).map((entry) => entry.ability?.name).filter(Boolean);
  const spriteUrl = data?.sprites?.other?.["official-artwork"]?.front_default ||
    data?.sprites?.front_default || "";
  const baseStatTotal = data?.stats.reduce((sum, s) => sum + s.base_stat ,0);
  const habitatName = species?.habitat?.name ?? "Unknown";

  function handleToggleMember(pokemonId, nextTeamIds) {
      if (Array.isArray(nextTeamIds)) {
        setTeamIds(nextTeamIds);
        return;
      }
      const next = toggleTeamMember(pokemonId);
      setTeamIds(next.teamIds);
    }

  return (
    <main>
      <Header />
      
      <section title='Pokemon Profile' className='mt-20'>
        <div className="flex items-center justify-between m-3">
          <NavLink to="/" className="text-sm font-medium underline">
            {`< Back to Roster`}
          </NavLink>
          <h1 className="text-2xl font-bold dark:text-white">Detailed Information</h1>
        </div>

         {loading ? (
          <p>Loading Pokémon details...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : !data ? (
          <p>No Pokémon found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div>
              <CardDisplay
                key={data.id}
                pokemon={data}
                selected={teamIds.includes(data.id)}
                onTeamToggle={handleToggleMember}
                showDetailButton={false}
                showTeamButton={true}
              />
              <div className='m-3 grid grid-cols-2'>
                <Button className="bg-blue-950 border border-white dark:text-white">{`< Previous Evolution`}</Button>
                <Button className="bg-blue-950 border border-white dark:text-white">{`Next Evolution >`}</Button>
              </div>
              <div className='scale-50'>
                <CardDisplay
                    key={data.id}
                    pokemon={data}
                    selected={teamIds.includes(data.id)}
                    onTeamToggle={handleToggleMember}
                    showDetailButton={false}
                    showTeamButton={true}
                  />
              </div>
            </div>
            

            <div className="space-y-4 rounded-lg border-4 border-blue-950 p-5">
              <div>
                <h1 className="text-2xl font-bold capitalize">
                  {data.name} <span className="text-muted-foreground">#{data.id}</span>
                </h1>
              </div>
              <div>
                <h2 className="font-semibold">Description</h2>
                <p className="capitalize">-</p>
              </div>

              <div className='grid grid-cols-2'>
                <h2 className="font-semibold">Height</h2>
                <h2 className="font-semibold">Weight</h2>
                <p>{(data.height / 10).toFixed(1)} m</p>
                <p>{(data.weight / 10).toFixed(1)} kg</p>
              </div>

              <div className='grid grid-cols-2'>
                <h2 className="font-semibold">Abilities</h2>
                <h2 className="font-semibold">Habitat</h2>
                <p className="capitalize">{abilities.join(", ") || "None"}</p>
                <p className="capitalize">{habitatName}</p>
              </div>

              <div>
                <h2 className="font-semibold mb-1">Base Stats</h2>
                <ul className="space-y-1 text-sm">
                  {stats.map((s) => (
                    <li key={s.stat?.name} className="flex justify-between capitalize">
                      <span>{s.stat?.name}</span>
                      <span className="font-medium">{s.base_stat}</span>
                    </li>
                  ))}
                  <li className="flex justify-between capitalize">
                    <h2 className="font-semibold mb-1">Total</h2>
                    <h2>{baseStatTotal}</h2>
                  </li>
                </ul>
              </div>

              <div className='grid grid-cols-3'>
                <h2 className="font-semibold">Weakness</h2>
                <h2 className="font-semibold">Resistance</h2>
                <h2 className="font-semibold">Immune</h2>
                <p>{(data.height / 10).toFixed(1)} m</p>
                <p>{(data.weight / 10).toFixed(1)} kg</p>
                <p>{(data.weight / 10).toFixed(1)} kg</p>
              </div>

            </div>
          </div>
        )}
      </section>
      
      <Footer />
    </main>
  )
}
