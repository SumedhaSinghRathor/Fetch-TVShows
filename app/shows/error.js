"use client";
import React from "react";

const Error = ({ error }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-6">
      <div className="p-6 max-w-md w-full bg-white rounded-lg border border-red-300 shadow-md">
        <h1 className="text-2xl font-bold text-red-600">An Error Occured</h1>
        <p className="text-red-500">{error?.message}</p>
      </div>
    </div>
  );
};

export default Error;
