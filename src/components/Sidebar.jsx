import React, { useState } from "react";
import { Link } from "react-router-dom";
import { GiCookingPot } from "react-icons/gi";
import { IoClose } from "react-icons/io5";
import Search from "./Search";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <div>

      <button
        onClick={() => setOpen(true)}
        type="button"
        className="inline-flex items-center p-2 mt-2 ms-3 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
      >
        <span className="sr-only">Open sidebar</span>
        <svg
          className="w-6 h-6"
          aria-hidden="true"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            clipRule="evenodd"
            fillRule="evenodd"
            d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"
          />
        </svg>
      </button>

      <aside
        className={`fixed top-0 left-0 z-40 w-64 h-screen transition-transform bg-gray-50 dark:bg-gray-400 shadow-lg
       ${open ? "translate-x-0" : "-translate-x-full"} sm:translate-x-0`}
        aria-label="Sidebar"
      >
        <div className="h-full px-3 py-6 overflow-y-auto relative">
          <button
            onClick={() => setOpen(false)}
            className="absolute top-3 right-3 p-2 rounded-full hover:bg-gray-200 transition sm:hidden"
          >
            <IoClose className="w-6 h-6 text-gray-700" />
          </button>

          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2 mb-6">
            <GiCookingPot /> MealMate
          </h1>

          <Search />

          <ul className="space-y-2 font-medium mt-4">
            <li>
              <Link
                to="/"
                onClick={() => setOpen(false)} 
                className="flex items-center gap-3 p-2 w-full rounded-lg text-gray-900 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700 transition"
              >
                <span className="whitespace-nowrap">All Categories</span>
              </Link>
            </li>
          </ul>
        </div>
      </aside>

      {open && (
        <div
          className="fixed inset-0 bg-opacity-40 z-30 sm:hidden"
          onClick={() => setOpen(false)}
        ></div>
      )}
    </div>
  );
}
