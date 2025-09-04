import React from "react";

export default function MealInfoCard({ meal }) {
  return (
    <div className="space-y-6 p-4">
      <div className="bg-white rounded-xl flex flex-col md:flex-row gap-4 md:gap-6">
        <div className="flex flex-col items-start bg-gray-50 border border-gray-200 rounded-xl p-3 md:p-4 shadow-inner w-full md:w-96">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full h-48 sm:h-64 md:h-80 object-cover rounded-xl shadow mb-3 md:mb-4"
          />
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800">{meal.strMeal}</h2>
          <p className="text-gray-500 italic text-sm sm:text-base">
            {meal.strCategory} • {meal.strArea}
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 md:p-4 shadow-inner w-full md:w-96">
          <h3 className="text-lg text-gray-800 font-semibold mb-2">Ingredients</h3>
          <ul className="list-disc list-inside text-gray-700 text-sm sm:text-base">
            {Array.from({ length: 20 }).map((_, i) => {
              const ingredient = meal[`strIngredient${i + 1}`];
              const measure = meal[`strMeasure${i + 1}`];
              return (
                ingredient &&
                ingredient.trim() && (
                  <li key={i}>
                    {ingredient} —{" "}
                    <span className="text-xs sm:text-sm text-gray-500">{measure}</span>
                  </li>
                )
              );
            })}
          </ul>
        </div>
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 md:p-4 shadow-inner">
        <h3 className="text-lg font-semibold mb-2 sm:mb-3 text-gray-800">Instructions</h3>
        <p className="text-gray-700 leading-relaxed whitespace-pre-line text-sm sm:text-base">
          {meal.strInstructions}
        </p>
      </div>
    </div>
  );
}
