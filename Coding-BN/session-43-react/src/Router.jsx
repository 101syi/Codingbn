import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import App from "./App.jsx";
import About from "./About.jsx";
import Roster from "./Roster.jsx";
import TeamPage from "./TeamPage.jsx";
// import Home from "/Home.jsx";
import NotFound from "./NotFound.jsx";
import PokemonPage from "./PokemonPage.jsx";

const router = createBrowserRouter([
    { path: "/", element: <App /> },
    { path: "/about", element: <About /> },
    { path: "/pokemon", element: <Roster /> },
    { path: "/pokemon/:id", element: <PokemonPage /> },
    { path: "/teampage", element: <TeamPage /> },
    { path: "*", element: <NotFound /> },
]);

export default function AppRouter() {
    return <RouterProvider router={router} />;
}