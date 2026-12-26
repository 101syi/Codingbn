import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "../@/components/ui/button";
import { readSavedTheme, applyTheme } from "./pokemonLocalStore";

const linkClass = ({ isActive }) =>
  `transition ${
    isActive
      ? ""
      : "hover:text-yellow-600"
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
        <article id="header" className="grid grid-cols-4 bg-black text-white 
            h-auto w-full fixed none rounded-lg rounded-tl-none top-0 left-0 z-10">
        <div className="text-white text-4xl font-bold my-2">
            <NavLink to="/" className={linkClass}>
                Pokedex
            </NavLink>
        </div>
        <div className="flex flex-row text-white my-2 justify-evenly items-center col-span-2">
            <NavLink to="/fieldguide" className={linkClass}>Field Guide</NavLink>
            <NavLink to="/teambuilder" className={linkClass}>Team Builder</NavLink>
            <NavLink to="/compare" className={linkClass}>Compare</NavLink>
            <NavLink to="/quiz" className={linkClass}>Quiz</NavLink>
        </div>
        <div>
            <Button type="button" 
            variant="outline" 
            size="sm" onClick={handleToggleTheme}
            className="h-full w-full bg-white text-black 
                dark:bg-black dark:text-white
                hover:text-yellow-600">
                {theme === "dark" ? "Light Mode" : "Dark Mode"}
            </Button>
        </div>
        </article>
    );
    
}