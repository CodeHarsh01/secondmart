"use client";
import React from "react";

export default function Loader() {
  return (
    <div className="flex items-center justify-center h-full">
      {/* Light Mode Loader */}
      <div className="block dark:hidden">
        <video
          src="/car.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="h-56"
        />
      </div>

      {/* Dark Mode Loader */}
      <div className="hidden dark:block">
        <video
          src="/Loader.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="h-56"
        />
      </div>
    </div>
  );
}
