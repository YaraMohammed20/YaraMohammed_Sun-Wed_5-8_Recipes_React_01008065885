import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React, { useState } from "react";
import CategoryCard from "../components/CategoryCard";
import MealDetails from "../Pages/Details/MealDetails";
import CardMeal from '../components/CardMeal'

export default function Categories() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedMeal, setSelectedMeal] = useState(null);

  function getAllCat() {
    return axios.get("https://www.themealdb.com/api/json/v1/1/categories.php");
  }

  const { data, error, isLoading, isError } = useQuery({
    queryKey: ["category"],
    queryFn: getAllCat,
  });

  const {
    data: mealsData,
    isLoading: mealsLoading,
    error: mealsError,
  } = useQuery({
    queryKey: ["meals", selectedCategory],
    queryFn: () =>
      axios.get(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${selectedCategory}`
      ),
    enabled: !!selectedCategory && !selectedMeal,
  });

  if (isLoading) return <p>Loading categories...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return (
    <div className="p-6">
      {!selectedCategory ? (
    
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-6">
          {data?.data?.categories?.map((cat) => (
            <CategoryCard
              key={cat.idCategory}
              name={cat.strCategory}
              img={cat.strCategoryThumb}
              description={cat.strCategoryDescription}
              onClick={() => setSelectedCategory(cat.strCategory)}
            />
          ))}
        </div>
      ) : selectedMeal ? (

        <MealDetails
          mealId={selectedMeal}
          onBack={() => setSelectedMeal(null)}
        />
      ) : (

        <div>
          <button
            onClick={() => setSelectedCategory(null)}
            className="mb-4 px-4 py-2 bg-yellow-500 text-white rounded-lg shadow hover:bg-yellow-600 transition"
          >
            ← Back to Categories
          </button>

          {mealsLoading ? (
            <p>Loading meals...</p>
          ) : mealsError ? (
            <p>Error: {mealsError.message}</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {mealsData?.data?.meals?.map((meal) => (
                <CardMeal
                  key={meal.idMeal}
                  name={meal.strMeal}
                  img={meal.strMealThumb}
                  onClick={() => setSelectedMeal(meal.idMeal)}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}