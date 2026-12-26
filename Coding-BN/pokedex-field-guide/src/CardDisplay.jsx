import { useEffect, useState } from "react";
import { fetchPokemon } from "./pokemonAPI";
import { NavLink } from "react-router-dom";
import { toggleTeamMember } from "./pokemonLocalStore";

import {Card} from '../@/components/ui/card';
import {Badge} from '../@/components/ui/badge';
import {Skeleton} from '../@/components/ui/skeleton';
import {Button} from '../@/components/ui/button';

export default function CardDisplay({id=1, pokemon, selected=false, onTeamToggle, showDetailButton=true,showTeamButton=true, viewMode="grid"}){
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
                        className="capitalize bg-blue-950 text-white m-1" >{t.type.name}</Badge>);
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

    if(viewMode == "list"){
        return(
            <div className="border border-white rounded-lg">
            <div className={["flex items-center justify-between rounded-lg border-8 border-blue-950 p-3 text-black bg-gray-300/80",
            isinTeam ? " border-yellow-600" : " border-blue-950"].join(" ")}>

            <div className="flex flex-row gap-4 text-left">
                <div className="flex items-center justify-center">
                    {artwork && <img src={artwork} alt={data.name} className="aspect-square w-14 object-contain"/>}
                </div>
                <div>
                    <div className="flex items-center gap-3 min-w-0">
                    <span className="text-sm w-12 text-black">#{pokemon.id}</span>
                    <span className="font-semibold capitalize truncate">{pokemon.name}</span>
                    <span>{types}</span>
                    
                    </div>
                    <div className="flex items-center gap-3 min-w-0">
                        <span>Base Stat Total: {baseStatTotal}</span>
                        {showDetailButton && (       
                            <NavLink to={`/pokemon/${data.id}`} className="text-yellow-600 dark:text-yellow-100 underline">Check Details</NavLink>
                        )}
                    </div>
                </div>
            
            </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleTeamClick(pokemon.id)}
                    className={
                      isinTeam
                        ? "rounded-md bg-yellow-600 px-3 py-1 text-sm font-medium text-white"
                        : "rounded-md border px-3 py-1 text-sm font-medium bg-blue-950 text-white"
                    }
                  >
                    {isinTeam ? "In Team" : "+Team"}
                  </button>
                </div>
              </div>
              </div>
        );
    }

    return(
    <section className={["border-2 border-white rounded-2xl p-4", 
        isinTeam ? "bg-yellow-600" : "bg-blue-950"].join(" ")}>
        <Card className="rounded-2xl border-2 border-white dark:bg-gray-300/80 text-black
            w-full h-full overflow-hidden aspect-3/4.25">
            <div className="grid grid-cols-3">
                <p className="bg-blue-950/80 rounded-2xl text-white w-17 font-extrabold">#{data.id}</p>
                <h2 className="capitalize col-span-2">{data.name}</h2>
            </div>            
            <div className="flex items-center justify-center">
                {artwork && <img src={artwork} alt={data.name} className="aspect-square w-3/5 object-contain"/>}
            </div>
            
            <div className="grid grid-cols-2">
                <p>Type</p>                
                <p>Base stat total:</p>
                <p className="justify-center">{types}</p>
                <h2>{baseStatTotal}</h2>
            </div>
            {showDetailButton && (       
                <NavLink to={`/pokemon/${data.id}`} className="text-yellow-700 font-bold underline">Check Details</NavLink>
            )}
            {showTeamButton && (
                <Button type="button" 
                    aria-pressed={isinTeam}
                    onClick={handleTeamClick}
                    className={[isinTeam ? "bg-yellow-600 text-white" : "bg-blue-950 text-white"].join(" ")}>
                {isinTeam ? "In Team" : "+Team"}
                </Button>
            )}
        </Card>
    </section>
    );
    
};