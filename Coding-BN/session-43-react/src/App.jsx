import './App.css'
import PokemonCard from './PokemonCard';
import Header from './Header';
import Footer from './Footer';
import Section from './Section';
import PracticeCounter from './PracticeCounter';
import { useEffect, useState } from 'react';
import {Button} from '/@/components/ui/button';
import { filterRoster } from './filterRoster';
import TrainerNote from './TrainerNote';
import useTeam from './useTeam';
import { Route, Routes } from "react-router";

function App() {
  const region = "Kanto";
  const starters = ["Bulbasaur", "Charmander", "Squirtle"];
  const totalPick = starters.length;

  const bulbasaur = { id: 1, name: "Bulbasaur", type: "Grass",
    description: "A Grass-type starter Pokémon.", group:"Kanto Starters" };
  const charmander = { id: 4, name: "Charmander", type: "Fire",
    description: "A Fire-type starter Pokémon.", group:"Kanto Starters" };
  const squirtle = { id: 7, name: "Squirtle", type: "Water",
    description: "A Water-type starter Pokémon.", group:"Kanto Starters" };
  const pikachu = { id: 35, name: "Pikachu", type: "Electric",
    description: "A Pikachu-type starter Pokémon.", group:"Other Kanto Pokemon" };
  const geodude = { id: 74, name: "Geodude", type: "Water",
    description: "A Rock-type starter Pokémon.", group:"Other Kanto Pokemon" };
  const eevee = { id: 133, name: "Eevee", type: "Water",
    description: "A Normal-type starter Pokémon.", group:"Other Kanto Pokemon" };
  const vulpix = { id: 37, name: "Vulpix", type: "Fire",
    description: "A Normal-type starter Pokémon.", group:"Other Kanto Pokemon" };
  const psyduck = { id: 54, name: "Psyduck", type: "Water",
    description: "A Normal-type starter Pokémon.", group:"Other Kanto Pokemon" };

  const roster = [eevee, bulbasaur, charmander, squirtle, pikachu, geodude, vulpix, psyduck];

  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [sort, setSort] = useState("Name A-Z");
  // const [teamID, setteamID] = useState([]);
  // const MAX_TEAM_SIZE = 3;
  const {teamIds = [], clearTeam, toggleMember, teamMessage, toggleCaptain, captainID} = useTeam() ?? {};
  const searchRoster = filterRoster(roster, query, type, sort);
  console.log("search:",searchRoster);
  const [teamWarning, setTeamWarning] = useState("");

  const teamMembers = teamIds
    .map((id) => roster.find((pokemon) => pokemon.id === id))
    .filter(Boolean);

  function clearFilter() {
    setType("All");
  }

  const pokeCount = searchRoster.length;     

  let message="";
  if (totalPick >= 3){
    message = "Roster Ready!";
  }else{
    message = "Roster not ready...";
  }

  useEffect(() => {
    console.log("useteam teamid app:", teamIds);
  }, [teamIds]);


  return (
    <main id="roster" className="mt-6 space-y-8">
      <Header />

      {/* <Routes>
        <Route path="/" element={} />
        <Route path="/pokemon/:id" element={<PokemonPage roster={roster} />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<MissingPage title="Page not found" />} />
      </Routes> */}

    <div className='grid grid-cols-1'>
      <label>Search Pokémon
        <input value={query} onChange={e => setQuery(e.target.value)} className='border border-gray-500 rounded' />
      </label>
      <label>Type
        <select value={type} onChange={e => setType(e.target.value)} className='border border-black rounded'>
          {["All", "Grass", "Fire", "Water", "Normal"]
          .map(t => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label>Sort by
        <select value={sort} onChange={e => setSort(e.target.value)} className='border border-black rounded'>
          {["Name A-Z", "Pokedex Number"]
          .map(t => <option key={t}>{t}</option>)}
        </select>
      </label>
      <Button type="button" onClick={clearFilter} className="text-black border-4 border-black">Clear Filter</Button>
      
    </div>
      
      {/* <p role="status">Team count:{teamIds.length}</p> */}
      <section aria-label="Active team">
  <div role="status" className="text-black">
    <strong>Team ({teamMembers.length}/3):</strong>
    {teamMembers.length === 0 ? (
      <span> None selected</span>
    ) : (
      <ul className="team-list">
        {teamMembers.map((pokemon) => {
          const isCaptain = pokemon.id === captainID;
          return (
            <li key={pokemon.id}>
              <span>
                {pokemon.name}
                {isCaptain ? " (Captain)" : ""}
              </span>
              <Button
                type="button"
                aria-pressed={isCaptain}
                className={` 
                ${isCaptain ? "border-2 border-green-500" : "border-2 border-black text-black"  } `}
                
                onClick={() => toggleCaptain(pokemon.id)}
              >
                {isCaptain ? "Captain" : "Make captain"}
              </Button>
              <Button
                type="button"
                className={`border-2 border-black text-black `}
                onClick={() => toggleMember(pokemon.id)}
              >
                Remove
              </Button>
            </li>
          );
        })}
      </ul>
    )}
  </div>

  {teamMembers.length > 0 && (
    <button type="button" onClick={clearTeam}>
      Clear team
    </button>
  )}

  {teamMessage && (
    <p role="status" className="team-message">
      {teamMessage}
    </p>
  )}
</section>



      <Section title="Starter Pokémon">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2
          md:grid-cols-3 md:gap-6">
          {pokeCount == 0 ? (
            "No Pokemon"
          ):(
          searchRoster
            .filter(pokemon => 
              pokemon.group === "Kanto Starters")
            .map(pokemon => (
              <PokemonCard key={pokemon.id} pokemon={pokemon} 
                selected={teamIds.includes(pokemon.id)} 
                onTeamToggle={toggleMember}/>
            ))
          )}
        </div>
      </Section>
      <Section title="Other Kanto Pokémon">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2
          md:grid-cols-3 md:gap-6">
          {pokeCount == 0 ? (
            "No Pokemon"
          ):(searchRoster
            .filter(pokemon => 
              pokemon.group === "Other Kanto Pokemon")
            .map(pokemon => (
              <PokemonCard key={pokemon.id} pokemon={pokemon} 
                selected={teamIds.includes(pokemon.id)} 
                onTeamToggle={toggleMember}/>
            )))
            }
        </div>
      </Section>

      <TrainerNote pokemon={roster} />

      <Section title="Trainer Guide">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2
          md:grid-cols-3 md:gap-6">
          <ul>
            <li>Choose the common pokemon</li>
            <li>Each pokemon power relate to its type</li>
            <li>Have fun!</li>            
          </ul> 
        </div>
      </Section>

      <Footer />
    </main>
  )
}

export default App
