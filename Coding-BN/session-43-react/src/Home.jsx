import { Link } from "react-router";

export default function Home() {
    return (
        <main>
            <h1>Pokédex</h1>
            <p>Choose a Pokémon to see its details.</p>
            <nav aria-label="Main navigation">
                <Link to="/pokemon">Browse Pokémon</Link>
                <Link to="/about">About</Link>
            </nav>
        </main>
    );
}