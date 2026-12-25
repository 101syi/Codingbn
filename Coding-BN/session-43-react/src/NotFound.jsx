import { Link } from "react-router";
export default function NotFound() {
return (
<main>
<h1>Page not found</h1>
<p>This address is outside the Pokédex.</p>
<Link to="/">Back to home</Link>
</main>
);
}