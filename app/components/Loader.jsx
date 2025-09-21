"use client";
import Image from "next/image";
import React from "react";

export default function Loader() {
  return (
    <div className="flex items-center justify-center h-full">
      {/* Light Mode Loader */}
      <div className="block dark:hidden">
        <Image
          src="/Car.gif"
          alt="Loader"
          width={250}
          height={250}
          unoptimized={true}
        />
      </div>
    </div>
  );
}
