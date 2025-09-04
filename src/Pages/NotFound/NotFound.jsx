import React from "react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-2xl font-bold mb-2  text-red-600">Page Not Found!</h1>
      <h1 className="text-2xl font-bold mb-2 text-red-600">404 Not Found!</h1>
      <p className="text-gray-600">Sorry, the page you are looking for does not exist.</p>
    </div>
  );
}
