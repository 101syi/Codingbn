import { useState } from "react";
import {Button} from '/@/components/ui/button';
import { useEffect } from "react";

const NOTEBOOK_KEY = "pokedex-notes-v1";

export default function TrainerNote({pokemon}){
    const [pokeName, setPoke] = useState("");
    const [title, setTitle] = useState("");
    const [draft, setDraft] = useState("");
    // const [savedNote, setSavedNote] = useState("");
    const [savedNote, setSavedNote] = useState( 
        () => localStorage.getItem(NOTEBOOK_KEY) ?? "");
    const [errorT, setErrorT] = useState("");
    const [errorN, setErrorN] = useState("");
    const [error, setError] = useState("");
    // const [notes, setNotes] = useState([]);
    const [pokemonNote, setPokemonNote] = useState(loadInitialNotes); 
    const [editID, setEditID] = useState(null); 
    const [noteFilter, setNoteFilter] = useState("");
    
    console.log(pokemon);
    console.log(savedNote);
    
    function checkTitle(title){
        const cleanTitle = title.trim();
        if (cleanTitle.length === 0){
            setErrorT("");
            return;
        }
        if (cleanTitle.length < 3 || cleanTitle.length >30) {
            setErrorT("Enter at between 3 to 30 characters.");
            return;
        }
        setErrorT("");        
    }
    function checkDraft(draft){
        const cleanDraft = draft.trim();
        if(cleanDraft.length === 0){
            setErrorN("");
            return;
        }
        if (cleanDraft.length < 5 || cleanDraft.length  > 80) {
            setErrorN("Enter at between 5 to 80 characters.");
            return;
        }
        setErrorN("");
    }
    function createNoteId(notes, pokemonId) {
        const prefix = `note-${pokemonId}-`;
        let maxSeq = 0;

        for (const note of notes) {
            const id = typeof note === "string" ? note : note?.id;
            if (typeof id === "string" && id.startsWith(prefix)) {
            const num = Number(id.slice(prefix.length));
            if (Number.isInteger(num) && num > maxSeq) {
                maxSeq = num;
            }
            }
        }

        return `${prefix}${maxSeq + 1}`;
    }
    function loadInitialNotes() {
        try {
            const raw = localStorage.getItem(NOTEBOOK_KEY);
            if (!raw) return [];
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }
    function upsertPokemonNote(prev, newNote) {
        console.log("prev array",prev);
        console.log("newNote array",newNote);
        const matchID = newNote.noteID ?? prev.id;
        const index = prev.findIndex((item) => (item.noteID === item.id) === matchID);
        if (index === -1) {
            return [...prev, {...newNote, pokemon_note: newNote.note }];
        }
        return prev.map((item, i) =>
            i === index
            ? {
                ...item,
                pokemon_title: newNote.title,
                pokemon_note: newNote.note,
                }
            : item
        );
    }    
    function handleSubmit(event) {
        event.preventDefault();
        
        const cleanTitle = title.trim();
        if (cleanTitle.length < 3 || cleanTitle.length > 30) {
            setError("Title should be between 5 to 80 characters.");
           return;
        }  
        const cleanDraft = draft.trim();
        if (cleanDraft.length < 5 || cleanDraft.length > 80) {
            setError("Note should be between 5 to 80 characters.");
           return;
        }

        if (editID !== null) {
            setPokemonNote((prev) =>
                prev.map((item) =>
                    item.noteId === editID
                    ? {
                        ...item,
                        note: cleanDraft,
                        pokemon_note: cleanDraft,
                        }
                    : item
                )
                );
            cancelNote();
            return;
        }

        const pokeSelect = pokemon.find(p => p?.name === pokeName);
        const pokeID = pokeSelect?.id;
        if (!pokeID) return;

        setPokemonNote((prevNotes) => {
            const newNoteID = createNoteId(prevNotes, pokeID)
            const newNote = {
            id: pokeID,
            name: pokeName,
            title: cleanTitle,
            note: cleanDraft,
            pokemon_title: cleanTitle, //for edit mode
            pokemon_note: cleanDraft, //for edit mode
        };
            console.log("next pokemonNote:", newNote);
            return upsertPokemonNote(prevNotes, newNote);
        });

        setError("");
        setSavedNote(cleanDraft);
        setDraft(""); 
        setTitle("");
    }
    function cancelNote(){
        setEditID(null);
        setError("");
        setDraft(""); 
        setTitle("");
        setPoke("");
    }
    function editNote(item){
        setEditID(item.id);
        setPoke(item.name ?? "");
        setTitle(item.noteTitle ?? item.title ?? "");
        setDraft(item.pokemon_note ?? item.note ?? "");
    }
    function deleteNote(itemDeleteID){
        setPokemonNote(prev =>
            prev.map(item =>
                item.id === itemDeleteID? {
                    ...item,
                    pokemon_title: "",
                    pokemon_note: "",
                } : item
            ) 
        )
    }
    function displayNote(savedEntries, name){
        const filtered = name
            ? savedEntries.filter((item) => item.name === name)
            : savedEntries;

        if (filtered.length === 0) {
            return <p>No notes for {name}.</p>;
        }

        return(
            <ul>
        {filtered
        .map((item) => (
            <li key={item.noteID}>
            <strong>{item.name}</strong>
            {item.noteTitle ? ` — ${item.noteTitle}` : ""}
            <p>{item.pokemon_title}</p>
            <p>{item.pokemon_note}</p>
            <Button type="button" onClick={() => editNote(item)} className="text-black">Edit</Button>
            <Button type="button" onClick={() => deleteNote(item.notedID ?? item.id)} className="text-black">Delete</Button>
            </li>
        ))}
        </ul>
        )
        
    }

    const savedEntries = pokemonNote.filter(
        (item) => item?.pokemon_note && item.pokemon_note.trim().length > 0
    );    

   useEffect(() => {
        try {
        localStorage.setItem(NOTEBOOK_KEY, JSON.stringify(pokemonNote));
        } catch {
        }
    }, [pokemonNote]);

    return(
        <section>
            <h2>Trainer Note</h2>
            <form className="grid grid-cols-1" onSubmit={handleSubmit}>
                <label htmlFor="pokemon-note">
                    <select id="pokemon-note" value={pokeName} onChange={e => {setPoke(e.target.value)}} disabled={editID !== null}>
                        <option value="">Choose a Pokemon</option>
                        {pokemon.map((item) => (
                        <option key={item?.id} value={item?.name}>
                            {item?.name}
                        </option>
                        ))}
                    </select>
                </label>

                <label htmlFor="title-note">Title</label>
                <textarea id="title-note" value={title}
                    onChange={e => {setTitle(e.target.value); checkTitle(e.target.value);} } className="border-2"
                    aria-invalid={Boolean(errorT)}
                    aria-describedby={errorT ? "title-note-error" : undefined}
                    disabled={editID !== null}/>
                {errorT && <p id="title-note-error" role="alert">{errorT}</p>}

                <label htmlFor="trainer-note">Trainer note</label>
                <textarea id="trainer-note" value={draft}
                    onChange={e => {setDraft(e.target.value); checkDraft(e.target.value);}} className="border-2"
                    aria-invalid={Boolean(errorN)}
                    aria-describedby={errorN ? "note-error" : undefined} 
                    />
                {errorN && <p id="note-error" role="alert">{errorN}</p>}
                {/* {savedNote && <p role="status">Saved note: {notes}</p>} */}
                <Button type="button" onClick={cancelNote} className="border-2 border-black rounded text-black">Cancel</Button>
                <Button type="submit" className="border-2 border-black rounded text-black">Save</Button>
            </form> 
            <section aria-label="Saved trainer notes" className="border-2 border-black-500">
                <h3>Saved Notes</h3>
                <label>Filter Note
                    <select value={noteFilter} onChange={e => setNoteFilter(e.target.value)} >
                    <option value="">All Pokemon</option>
                    {pokemon
                    .map(t => <option key={t?.id} value={t?.name}>{t?.name}</option>)}
                    </select>
                </label>
                {savedEntries.length === 0 ? (
                    <p>No trainer notes saved yet.</p>
                ) : (
                    displayNote(savedEntries, noteFilter)
                )}
            </section>
        </section>
    
    );

}
