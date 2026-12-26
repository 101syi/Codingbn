import {Button} from '../@/components/ui/button';
import { fetchAllTypes } from './pokemonAPI';
import { useEffect, useState } from 'react';

export default function FilterPokemon(
    {inputSearch, onSearchChange, 
    selectType, onTypeChange,
    selectSort, onSortChange,
    onReset, 
    viewMode, onViewChange}){

    const [types, setTypes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let ignore = false;

        async function loadTypes() {
            setLoading(true);
            setError("");

            try {
                const pokemonType = await fetchAllTypes();
                if (ignore) return;

                setTypes(pokemonType);

                console.log(`pokemon ${pokemonType.name}`);
            } catch (err) {
                console.error("FilterPokemon type fetch error:", err);
                if (!ignore) setError("Could not load Pokémon types.");
            }finally {
                if (!ignore) setLoading(false);
            }
        }
        loadTypes();
        return () => { ignore = true; };
    }, []);
    
    return(
       <section>
            <div className='bg-black text-red-500 font-semibold'>Filter Section</div>
            <div className='grid grid-cols-1'>
                <input type="search" 
                    value={inputSearch} 
                    onChange={e => onSearchChange(e.target.value)} 
                    placeholder='Search Pokemon Name/ID'
                    className='border border-black/50 rounded'/>
                <div>
                    <select value={selectType}
                    onChange={e => onTypeChange(e.target.value)}
                    aria-label='Select Type'
                    className='capitalize'>
                    <option value="">
                        {loading ? "Loading types..." : error ? "Types unavailable" : "All Types"}
                    </option>
                    {types.map((t) => (
                    <option key={t.name} value={t.name} className="capitalize">
                        {t.name}
                    </option>
                    ))}
                </select>
                </div>
                
                <select value={selectSort}
                    onChange={e => onSortChange(e.target.value)}
                    aria-label='Select Sort'>
                    <option value="id">Sort: ID Number</option>
                    <option value="name">Sort: Name (A–Z)</option>
                </select>
                <Button 
                    type="button" 
                    onClick={onReset}>Reset Filter</Button>

                <div>
                    <Button 
                        type="button" 
                        aria-pressed={viewMode === "grid"}
                        onClick={() => onViewChange("grid")}
                        variant="ghost"
                        className={viewMode==="grid" ? 'bg-black text-white hover:bg-red-500/50'
                            :'hover:bg-red-500/50'}>Grid View</Button>
                    <Button
                        type="button" 
                        aria-pressed={viewMode === "list"}
                        onClick={() => onViewChange("list")}
                        variant="ghost"
                        className={viewMode==="list" ? 'bg-black text-white hover:bg-red-500/50'
                            :'hover:bg-red-500/50'}>List View</Button>
                </div>                
            </div>
       </section>
    );
}