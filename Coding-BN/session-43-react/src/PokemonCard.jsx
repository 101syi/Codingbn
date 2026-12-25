import {Button} from '/@/components/ui/button';
import { useState } from "react";
import PracticeCounter from './PracticeCounter';
import PokemonDetails from './PokemonDetails';

// const name = "Bulbasaur";  

export default function PokemonCard({pokemon,selected = false, onTeamToggle}) {
    const type_color = {
        Grass: "border-green-500",
        Fire: "border-orange-500",
        Water: "border-blue-500",
    }
    
    // const [selected, setSelected] = useState(false);
    
    // function toggleSelected() {
    //     setSelected(previous => !previous);
    // }
    // const select_color = {
    //     selected: "border-green-500",
    // }

    const [details, setDetails] = useState(false);
    function showDetails() {
        setDetails(previous => !previous);
    }
    console.log("pokemoncard:",pokemon)

    return (
        <article className={`rounded-xl border bg-white p-4 
                            ${selected ? "border-green-500" : ""} `}>
            <h3 className="text-xl font-bold">#{pokemon?.id} {pokemon?.name}</h3>
            <PracticeCounter />
            <Button type="button" aria-expanded={details}  aria-controls={`deti`}
                className={`border-2 border-black text-black`}
                onClick={showDetails}>
                    {details? "Hide Details":"Show Details"}
            </Button>
            <Button type="button" aria-pressed={selected} 
                className={`border-2 border-black text-black  
                ${selected ? "border-green-500" : "" } `}
                onClick={() => onTeamToggle?.(pokemon.id)}>Select for team
            </Button>

            {details && (
                <div>
                    <span className={`mt-2 inline-block rounded-full px-2 py-1 text-xs text-black border-2 border-black ${type_color[pokemon?.type]}`}>
                    {pokemon?.type}
                    </span>
                    <p className="mt-2 text-slate-600">{pokemon?.description}</p>
                    {open && <PokemonDetails key={pokemon.id} id={pokemon.id} />}
                </div>                
            )}
            
            <p className='text-black'>{selected ? "Selected" : "Not selected"}</p>            
            {/* <p className='text-black'>{pokemon.map(p => p.note)}</p> */}
        </article>
    );
}