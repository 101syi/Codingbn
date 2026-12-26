import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "../@/components/ui/button";
import { readSavedTheme, applyTheme } from "./pokemonLocalStore";

const linkClass = ({ isActive }) =>
  `transition ${
    isActive
      ? ""
      : "hover:bg-slate-100 hover:text-red-500"
  }`;

export default function Header(){
    const [theme, setTheme] = useState(() => readSavedTheme());    

    useEffect(() => {
        applyTheme(theme);
    }, [theme]);

    function handleToggleTheme() {
        setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    }
    return(
        <article className="flex flex-row bg-black text-white none h-auto">
        <div className="text-red-600 text-4xl font-bold my-2">
            <NavLink to="/" className={linkClass}>
                SYI Pokedex
            </NavLink>
        </div>
        <div className="flex flex-row text-white my-2">
            <NavLink to="/fieldguide" className={linkClass}>Field Guide</NavLink>
            <NavLink to="/teambuilder" className={linkClass}>Team Builder</NavLink>
            <NavLink to="/compare" className={linkClass}>Compare</NavLink>
            <NavLink to="/quiz" className={linkClass}>Quiz</NavLink>
        </div>
        <div>
            <Button type="button" variant="outline" size="sm" onClick={handleToggleTheme}>
                {theme === "dark" ? "Light Mode" : "Dark Mode"}
            </Button>
        </div>
        </article>
    );
    
}