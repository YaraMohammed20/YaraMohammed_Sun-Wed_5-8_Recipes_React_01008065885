import React from "react";

export default function MealCard({ name, img, onClick }) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer bg-gray-100 p-4 rounded-xl shadow hover:scale-105 transition flex flex-col items-center text-center"
    >
      <img
        src={img}
        alt={name}
        className="w-40 h-40 object-cover rounded-lg mb-3 shadow" 
      />
      <h3 className="text-md font-semibold text-gray-700">{name}</h3>
    </div>
  );
}
