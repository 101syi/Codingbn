import { useEffect, useState } from "react";
import { fetchPokemon } from "./pokemonAPI";
import { NavLink } from "react-router-dom";
import { toggleTeamMember } from "./pokemonLocalStore";

import {Card} from '../@/components/ui/card';
import {Badge} from '../@/components/ui/badge';
import {Skeleton} from '../@/components/ui/skeleton';
import {Button} from '../@/components/ui/button';

export default function CardDisplay({id=1, pokemon, selected=false, onTeamToggle, showTeamButton=true}){
    const resolvedId = pokemon?.id ?? id;
    const [data, setData] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const isinTeam = Boolean(selected);
    
    useEffect(() => {
        let ignore = false;

        async function loadDetails() {
            setLoading(true);
            setError("");

            try {
                const pokemon = await fetchPokemon(resolvedId);
                if (ignore) return;

                setData(pokemon);

                console.log(`pokemon ${pokemon.name}`);
            } catch (err) {
                console.error("CardDisplay fetch error:", err);
                if (!ignore) setError("Could not load Pokémon details.");
            }finally {
                if (!ignore) setLoading(false);
            }
        }
        loadDetails();
        return () => { ignore = true; };
    }, [resolvedId]);

    function handleTeamClick() {
        const next = toggleTeamMember(resolvedId);
        onTeamToggle?.(resolvedId, next.teamIds);
    }

    if (loading) return <section>Loading...</section>;
    if (error) return <section>{error}</section>;
    if (!data) return <section>No Pokémon selected.</section>;
    
    const artwork = data?.sprites?.other?.["official-artwork"]?.front_default ||
    data?.sprites?.front_default || "";
    const types = data.types
        ?.map((t) => <Badge 
                        key={t.type.name} 
                        className="capitalize bg-black/70 " >{t.type.name}</Badge>);
    const baseStatTotal = data.stats?.reduce((sum, s) => sum + s.base_stat, 0);

    if (loading) {
    return (
        <Card className="p-4 space-y-3">
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-6 w-28" />
        <Skeleton className="h-24 w-24 mx-auto rounded-md" />
        <Skeleton className="h-4 w-24" />
        </Card>
    );
    }

    return(
    <section className="border-2 border-white rounded-2xl p-4 bg-blue-950">
        <Card className="rounded-2xl">
            <p>#{data.id}</p>
            <h2 className="capitalize">{data.name}</h2>
            {artwork && <img src={artwork} alt={data.name} />}
            <p>{types}</p>
            <p>Base stat total:</p> <h2>{baseStatTotal}</h2>
            <NavLink to={`/pokemon/${data.id}`} className="text-red-500 font-semibold underline">Details</NavLink>
            {showTeamButton && (
                <Button type="button" 
                    aria-pressed={isinTeam}
                    onClick={handleTeamClick}>
                {isinTeam ? "In Team" : "+Team"}
                </Button>
            )}
        </Card>
    </section>
    );
    
};