"use client";
import React from "react";

export default function Loader() {
  return (
    <div className="flex items-center justify-center h-full">
      {/* Light Mode Loader */}
      <div className="block dark:hidden">
        <img
          src="/car.gif"
          alt="Loading..."          
          className="h-56"
        />
      </div>
    </div>
  );
}
