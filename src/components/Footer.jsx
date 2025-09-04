import React from 'react';
import { GiCookingPot } from "react-icons/gi";

export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 sm:left-64 w-full sm:w-[calc(100%-16rem)] bg-white dark:bg-gray-400 shadow-md z-40 h-16">
      <div className="h-full max-w-screen-xl mx-auto px-4 flex items-center justify-between">
        
        <div className="flex items-center gap-2">
          <GiCookingPot className="text-xl text-gray-800" />
          <span className="text-lg font-semibold text-gray-800">MealMate</span>
        </div>

        <div className="hidden sm:flex gap-6 text-gray-700 text-sm">
          <a href="https://flowbite.com/" className="hover:underline">MealMate</a>
          <a href="https://tailwindcss.com/" className="hover:underline">Tailwind CSS</a>
          <a href="https://github.com/themesberg/flowbite" className="hover:underline">GitHub</a>
          <a href="https://discord.gg/4eeurUVvTy" className="hover:underline">Discord</a>
        </div>

        <p className="text-gray-700 text-xs sm:text-sm text-center">
          © 2025 Recipes.com - All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
