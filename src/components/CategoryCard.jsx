import React from "react";

export default function CategoryCard({ name, img, description, onClick }) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer bg-gray-100 p-4  hover:scale-105 transition rounded-xl shadow flex flex-col items-center text-center w-full max-w-xs mx-auto"
    >
      <img
        src={img}
        alt={name}
        className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-full mb-3 shadow"
      />
      <h3 className="text-lg font-semibold text-gray-700 mb-2">{name}</h3>
      <p className="text-sm text-gray-500 line-clamp-3">{description}</p>
    </div>
  );
}
