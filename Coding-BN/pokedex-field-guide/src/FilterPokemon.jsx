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

                console.log(`pokemon ${pokemonType}`);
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
        <div className='bg-gray-400 p-4 rounded-xl'>
       <section className='rounded-xl bg-white dark:bg-black p-3'>
            <div className='text-black dark:text-white font-bold text-xl'>Filter Pokemon Card</div>
            <div className='grid grid-cols-2 gap-1'>
                <input type="search" 
                    value={inputSearch} 
                    onChange={e => onSearchChange(e.target.value)} 
                    placeholder='Search Pokemon Name/ID'
                    className='h-8 bg-gray-100 dark:bg-gray-300 border border-black/30 dark:border-white/50 rounded text-black'/>
                <div>
                    <select value={selectType}
                    onChange={e => onTypeChange(e.target.value)}
                    aria-label='Select Type'
                    className='capitalize h-8 w-full bg-gray-100 dark:bg-gray-300 border border-black/30 dark:border-white/50 rounded text-black'>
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
                    aria-label='Select Sort'
                    className='h-8 bg-gray-100 dark:bg-gray-300 border border-black/30 dark:border-white/50 rounded text-black'>
                    <option value="idMinMax">Sort: ID Number (Ascending)</option>
                    <option value="idMaxMin">Sort: ID Number(Descending)</option>
                    <option value="nameAZ">Sort: Name (A–Z)</option>
                    <option value="nameZA">Sort: Name (Z-A)</option>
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
                        className={viewMode==="grid" ? 'bg-black text-white hover:bg-yellow-600/50 dark:bg-white dark:text-black'
                            :'hover:bg-yellow-500/50'}>Grid View</Button>
                    <Button
                        type="button" 
                        aria-pressed={viewMode === "list"}
                        onClick={() => onViewChange("list")}
                        variant="ghost"
                        className={viewMode==="list" ? 'bg-black text-white hover:bg-yellow-600/50 dark:bg-white dark:text-black'
                            :'hover:bg-yellow-500/50'}>List View</Button>
                </div>                
            </div>
       </section>
       </div>
    );
}