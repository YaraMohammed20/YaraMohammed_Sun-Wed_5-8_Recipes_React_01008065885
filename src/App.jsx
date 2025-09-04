import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useState } from "react";
import MainLayout from "./Pages/Layouts/MainLayout";
import Home from "./Pages/MainPages/Home";
import Details from "./Pages/Details/MealDetails";
import NotFound from "./Pages/NotFound/NotFound";
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';
import SearchProvider from "./context/SearchContext";

const queryClient = new QueryClient();

let route = createBrowserRouter([
  {
    path: "",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "meal/:id", element: <Details /> }
    ],
  },
  { path: "*", element: <NotFound /> },
]);

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SearchProvider>
        <RouterProvider router={route} />
      </SearchProvider>
    </QueryClientProvider>
  );
}

export default App;
