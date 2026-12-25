export default function TeamSummary({ members, onRemove, onClear }) {
return (
<section className="team-summary" aria-label="Your team">
<h2>Your team</h2>
<p role="status">Team count: {members.length}</p>

{members.length === 0 && <p>Your team is empty.</p>}

<ul>
    {members.map((pokemon) => (
    <li key={pokemon.id}>
        <span>{pokemon.name}</span>
        <button type="button" onClick={() => onRemove(pokemon.id)}>
            Remove {pokemon.name}
        </button>
    </li>
    ))}
</ul>
    <button type="button" onClick={onClear} disabled={members.length === 0}>
        Clear team
    </button>
</section>
);

}