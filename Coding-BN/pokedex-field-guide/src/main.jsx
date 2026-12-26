import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router-dom";

import './index.css';
import HomePage from "./HomePage";
import DetailPage from "./DetailPage";
import FieldGuidePage from "./FieldGuidePage";
import TeamBuilderPage from "./TeamBuilderPage";
import ComparePage from "./ComparePage";
import QuizPage from "./QuizPage";
import NotFoundPage from "./NotFoundPage";

const router = createBrowserRouter([
    { path: "/", element: <HomePage /> },
    { path: "/pokemon/:id", element: <DetailPage /> },
    { path: "/fieldguide", element: <FieldGuidePage /> },
    { path: "/teambuilder", element: <TeamBuilderPage /> },
    { path: "/compare", element: <ComparePage /> },
    { path: "/quiz", element: <NotFoundPage /> },
    { path: "*", element: <NotFoundPage /> },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);