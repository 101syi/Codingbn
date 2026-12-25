import { Link } from "react-router";
import { roster } from "./pokemon.js";
import PokemonCard from "./PokemonCard";
import useTeam from "./useTeam"; 

export default function TeamPage() {
  const { teamIds, toggleMember } = useTeam();
  const teamSet = new Set(teamIds);
  const selectedTeam = roster.filter((pokemon) => teamSet.has(pokemon.id));

  return (
    <main>
      <h1>Pokémon team</h1>

      {selectedTeam.length === 0 ? (
        <p>No Pokémon selected for your team yet.</p>
      ) : (
        <ul>
          {selectedTeam.map((pokemon) => (
            <li key={pokemon.id}>
              <PokemonCard
                pokemon={pokemon}
                selected={true}
                onTeamToggle={toggleMember}
              />
            </li>
          ))}
        </ul>
      )}

      <Link to="/">Back to home</Link>
    </main>
  );
}
