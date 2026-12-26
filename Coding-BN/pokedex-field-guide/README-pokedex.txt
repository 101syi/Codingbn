-----------------------------------------------
Pokedex by Masyitah Azamain
-----------------------------------------------

What the app does:
-Display & filter 488 pokemon, that can be filter by name/index/type of pokemon.
-Check pokemon details
-Create a team of 6 pokemon
-The app can also be viewed iin dark/light mode

-----------------------------------------------

How to run it:
Open the folder in VS Code and open terminal. 
The terminal directory should be the folder 'pokedex-field-guide'.
Then execeute 'npm run dev' to run the react file locally.

-----------------------------------------------
The routes can be refer in 'main.jsx' file:

const router = createBrowserRouter([
    { path: "/", element: <HomePage /> },
    { path: "/pokemon/:id", element: <DetailPage /> },
    { path: "/fieldguide", element: <FieldGuidePage /> },
    { path: "/teambuilder", element: <TeamBuilderPage /> },
    { path: "/compare", element: <ComparePage /> },
    { path: "/quiz", element: <NotFoundPage /> },
    { path: "*", element: <NotFoundPage /> },
]);

-----------------------------------------------

Data Source/API used:

"https://pokeapi.co/api/v2/pokemon";
"https://pokeapi.co/api/v2/type";
"https://pokeapi.co/api/v2/pokemon-species";

-----------------------------------------------

Live URL:
https://pokedex-masyitah.vercel.app/