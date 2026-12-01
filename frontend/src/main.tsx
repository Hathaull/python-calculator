import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import Calculator from "./components/Calculator.tsx";
import Converter from "./components/Converter.tsx";
import Utilities from "./components/Utilities.tsx";
import Dates from "./components/Dates.tsx";
import Stats from "./components/Stats.tsx";
import Grades from "./components/Grades.tsx";
import "./index.css";
import App from "./App.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Calculator /> },
      { path: "utilities", element: <Utilities /> },
      { path: "utilities/:conversion", element: <Converter /> },
      { path: "utilities/grades", element: <Grades /> },
      { path: "utilities/dates", element: <Dates /> },
      { path: "utilities/statistics", element: <Stats /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
