import './Header.css'

function showTeamHelp() {
    alert("Select the Pokémon you want on your team.");
}

function showRosterHelp() {
    alert("There are 3 Pokémon Starter");
}


export default function Header() {
    return (
        <header className="header-main">
            <h3 className="text-3xl font-bold">Kanto Field Guide</h3>
            <div className="header-menu">
                <a href="App.jsx#top-page">Browse Card</a>
                <button type="button" onClick={showTeamHelp}>
                    Team help
                </button>
                <button type="button" onClick={showRosterHelp}>
                    Roster Help
                </button>
            </div>
            
           
        </header>
    );
}