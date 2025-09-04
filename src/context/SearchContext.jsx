import React, { createContext, useState } from "react";
import { searchMealByName } from "../Service/API";

export const SearchContext = createContext();

export default function SearchProvider({ children }) {
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      setLoading(true);
      const res = await searchMealByName(query);
      setSearchResults(res.data.meals || []);
    } catch (error) {
      console.error("Search API error:", error);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SearchContext.Provider value={{ searchResults, loading, handleSearch }}>
      {children}
    </SearchContext.Provider>
  );
}
