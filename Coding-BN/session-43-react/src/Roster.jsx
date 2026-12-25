import { Link } from "react-router";
import { roster } from "./pokemon.js";
export default function Roster() {
return (
<main>
<h1>Pokémon roster</h1>
<ul>
{roster.map((pokemon) => (
<li key={pokemon.id}>
<Link to={`/pokemon/${pokemon.id}`}>{pokemon.name}</Link>
</li>
))}
</ul>
<Link to="/">Back to home</Link>
</main>
);
}