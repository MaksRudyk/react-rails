import React from "react";
import { Link } from "react-router-dom";

export const PageNotFound = () => {
  return (
    <div className="max-w-md space-y-8 text-center flex flex-col justify-center items-center mx-auto">
      <div>
        <h1 className="h1">404</h1>
      </div>

      <div className="space-y-4">
        <h2 className="h2">Page Not Found</h2>
        <p className="content-text">
          Oops! The page you're looking for doesn't exist.
        </p>
      </div>

      <div className="space-x-4 max-w-40 flex items-center justify-center">
        <Link
          to="/"
          className="flex text-nowrap h-fit justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-200">
          Go Back Home
        </Link>

        <Link
          to=".."
          className="flex text-nowrap h-fit justify-center py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-200">
          Go Back
        </Link>
      </div>
    </div>
  );
};
