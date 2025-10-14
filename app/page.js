"use client";

import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Herosection from "./components/Herosection";
import BrowseCatagory from "./components/BrowseCatagory";
import ActionCards from "./components/ActionCards";
import MostSearchedBikes from "./components/MostSearchBikes";
import OurTeam from "./components/OurTeam";
import Footer from "./components/Footer";
import Chooseus from "./components/Chooseus";
import {  FaWhatsapp } from "react-icons/fa";
import Loader from "./components/Loader";

export default function Page() {
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    setTimeout(() => {
      setLoading(false)
    }, 1200);
   
  }, [])


  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
       <Loader/>
      </div>
    );
  }

  return (
    <div className="relative">
      <Navbar/>
      <Herosection />
      <div className="mx-4 md:mx-5 lg:mx-38">
        <BrowseCatagory />
        <ActionCards />
        <MostSearchedBikes />
        <Chooseus />
        {/* <OurTeam /> */}
      </div>
      <Footer />
      <div
        onClick={() => window.open("https://wa.me/7880785069", "_blank")}
        className="bg-green-400 cursor-pointer rounded-full text-white fixed p-4 bottom-3 text-lg right-3 font-bold"
      >
        <FaWhatsapp />
      </div>

    </div>
  );
}
