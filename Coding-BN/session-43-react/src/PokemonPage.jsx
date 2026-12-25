import { Link, useParams } from "react-router";
import { roster } from "./pokemon.js";
export default function PokemonPage() {
const { id } = useParams();
const pokemon = roster.find((item) => String(item.id) === id);
if (!pokemon) {
return (
<main>
<h1>Pokémon not found</h1>
<Link to="/pokemon">Back to roster</Link>
</main>
);
}
return (
<main>
<h1>{pokemon.name}</h1>
<p>Pokémon ID: {id}</p>
<Link to="/pokemon">Back to roster</Link>
</main>
);
}