import React, { useContext } from "react";
import { SearchContext } from "../../context/SearchContext";
import Categories from "../../components/Categories";

export default function Home() {
  const { searchResults, loading } = useContext(SearchContext);

  return (
    <div className='sm:ml-5 pt-6'>
      <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-800 via-blue-500 to-blue-300 text-transparent bg-clip-text">
        Learn, Cook, Eat Food!
      </h1>

      {loading && <p className="mt-4 text-gray-600">Searching...</p>}

      {searchResults.length > 0 ? (
        <div className="mt-6">
          <h2 className="text-xl font-bold mb-4">Search Results</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {searchResults.map((meal) => (
              <div
                key={meal.idMeal}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  className="w-full h-40 object-cover"
                />
                <div className="p-3">
                  <h3 className="text-lg font-semibold">{meal.strMeal}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <Categories />
      )}
    </div>
  );
}

