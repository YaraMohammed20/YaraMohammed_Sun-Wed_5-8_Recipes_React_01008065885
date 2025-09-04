import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import MealInfoCard from "../Details/MealInfo";

export default function MealDetails({ mealId, onBack }) {
  function getMealDetails() {
    return axios.get(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
    );
  }

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["mealDetails", mealId],
    queryFn: getMealDetails,
  });

  if (isLoading) return <p>Loading meal details...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  const meal = data?.data?.meals?.[0];

  return (
    <div className="p-6">
      <button
        onClick={onBack}
        className="mb-6 px-4 py-2 bg-yellow-500 text-white rounded-lg shadow hover:bg-yellow-600 transition"
      >
        ← Back
      </button>

      {meal && <MealInfoCard meal={meal} />}
    </div>
  );
}
