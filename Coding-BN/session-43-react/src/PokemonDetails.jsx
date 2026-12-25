import { useEffect, useState } from "react";

const ENDPOINT = "https://pokeapi.co/api/v2/pokemon"; //API
const FACTBOOK_KEY = "pokedex-facts-";

function readCachedFacts(id) {
    try {
        const raw = localStorage.getItem(`${FACTBOOK_KEY}${id}`);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (
            parsed && 
            Number(parsed.id) === Number(id) &&
            typeof parsed.height === "number" &&
            typeof parsed.weight === "number" &&
            typeof parsed.type === "string"
        ) {
            return parsed;
        }
        return null;
    } catch {
        return null;
    }
}    

export default function PokemonDetails({ id }) {
//     const [data, setData] = useState(null);
    const [error, setError] = useState("");
    const [attempt, setAttempt] = useState(0);
    // const [savedFact, setSavedFact] = useState([]);
    // const [savedFact, setSavedFact] = useState(
    //     () => localStorage.getItem(FACTBOOK_KEY) ?? "");
    const [data, setData] = useState(() => readCachedFacts(id));
    const [forceRefreshId, setForceRefreshId] = useState(null);

    
    function retry() {
        setError("");
        setData(null);
        setForceRefreshId(id);
        setAttempt((previous) => previous + 1);
    }

    useEffect(() => {
        let ignore = false;
        const cached = readCachedFacts(id);
        const shouldForceRefresh = forceRefreshId === id;
        setError("");
        setData(cached);

        if (cached && !shouldForceRefresh) {
            return () => { ignore = true; };
        }

        async function loadDetails() {
            try {
                const response = await fetch(`${ENDPOINT}/${id}/`);
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                const result = await response.json();
                if (ignore) return;

                const slimFacts = {
                    id,
                    height: result.height,
                    weight: result.weight,
                    type: result.types?.[0]?.type?.name ?? "",
                    savedAt: new Date().toISOString(),
                };
                    try {
                        localStorage.setItem(FACTBOOK_KEY, JSON.stringify(slimFacts));
                    } catch {
                    }
                setData(slimFacts);
                if (shouldForceRefresh) setForceRefreshId(null);

            } catch {
                    if (!ignore && !cached) setError("Could not load Pokémon details.");
            }
        }
        loadDetails();

        console.log("details", id, "-", "data");
        
        return () => { ignore = true; };
    }, [id, attempt, forceRefreshId]);
    
    

    if (error) {
        return (
            <div>
                <p role="alert">{error}</p>
                <button type="button" onClick={retry}>Try again</button>
            </div>
        );
    }
    if (!data) return <p role="status">Loading Pokémon details…</p>;
    return (
        <dl className="facts">
            <div><dt>Height</dt><dd>{data.height / 10} m</dd></div>
            <div><dt>Weight</dt><dd>{data.weight / 10} kg</dd></div>
            <div><dt>Primary type</dt><dd>{data.type}</dd></div>
            
            {data.savedAt && (
                <div>
                    <dt>Last saved</dt>
                    <dd>{new Date(data.savedAt).toLocaleString()}</dd>
                </div>
            )}
        </dl>
    );
}