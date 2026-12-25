import {Link} from "react-router";

export default function About() {
    return (
    <main>
    <h1>About this Pokédex</h1>
    <p>This app lists Pokémon and gives each one an address.</p>
    <Link to="/">Back to home</Link>    
    </main>
    );
}