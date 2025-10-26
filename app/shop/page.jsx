"use client";

import React, { useEffect, useState, Suspense } from "react";
import Footer from "../components/Footer";
import Card from "../components/Card";
import Navbar from "../components/Navbar";
import { databases } from "../appwriteconfig";
import { useRouter, useSearchParams } from "next/navigation";
import Loader from "../components/Loader";
import Link from "next/link";

// ✅ Separate component for search logic
function ShopContent() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // search filter 
  const searchparam = useSearchParams();
  const categoryValue = searchparam.get("category")?.toLowerCase();
  const vehicleValue = searchparam.get("vehicleType")?.toLowerCase();
  const cityValue = searchparam.get("city")?.toLowerCase();
  const brandValue = searchparam.get("brand")?.toLowerCase();
  const priceValue = searchparam
    .get("price")
    ?.toLowerCase()
    .split("+")[0]
    .split("₹")[1];
  const fuelValue = searchparam.get("fuel")?.toLowerCase();

  const city = ["All","Mumbai", "Bangalore", "Pune", "Delhi", "Gurugram","Kolkata", "Hyderabad", "Noida"]

  // 🔹 Filter States
  const MAX_PRICE = "5000000"; // Define a maximum price constant
  const MAX_KM = 200000;

  const [vehicleType, setVehicleType] = useState(vehicleValue ? vehicleValue : "All");
  const [category, setCategory] = useState(categoryValue ? categoryValue : "All");
  const catagoryList = [
    "All",
    "Commuter",
    "Sports",
    "Cruiser",
    "Hatchback",
    "Sedan",
    "SUV",
    "Off-Road",
    "Luxury",
  ];

  // Price range state uses the numeric string value
  const [priceRange, setPriceRange] = useState(priceValue ? priceValue.toString().replace(/,/g, "") : MAX_PRICE);
  const [brand, setBrand] = useState(brandValue ? brandValue : "All");
  // KM Driven state is initialized to MAX_KM (number)
  const [kmDriven, setKmDriven] = useState(MAX_KM);
  const [year, setYear] = useState("All");
  const [fuel, setFuel] = useState(fuelValue ? fuelValue : "All");
  const [owner, setOwner] = useState("All"); 
  const [location, setLocation] = useState(cityValue ? cityValue : "All");

  // 🔹 Fetch all listings from Appwrite
  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const res = await databases.listDocuments(
          "68b723f00006765dc8bd", // databaseId
          "listings" // collectionId
        );
        setVehicles(res.documents);
      } catch (error) {
        console.error("Error fetching vehicles:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles();
  }, []);

  // 🔹 Apply Filters
  const filteredVehicles = vehicles.filter((v) => {
    // --- Data Safety & Standardization ---
    const docCategory = v.category?.toLowerCase() ?? "";
    const docType = v.vehicleType?.toLowerCase() ?? "";
    const docBrand = v.brand?.toLowerCase() ?? "";
    const docLocation = v.sellerLocation?.toLowerCase() ?? "";
    const docFuel = v.fuel?.toLowerCase() ?? "";
    const docYear = v.year?.toString() ?? ""; 
    const docOwners = v.owners?.toString() ?? ""; 

    // --- Filter Logic ---
    const matchesCategory = category === "All" || docCategory === category.toLowerCase();
    const matchesType = vehicleType === "All" || docType.toLowerCase() === vehicleType.toLowerCase();
    const matchesBrand = brand === "All" || docBrand === brand.toLowerCase();
    
    // Price filter checks if the vehicle price is <= the selected MAX price
    const selectedMaxPrice = Number(priceRange);
    const matchesPrice = selectedMaxPrice === Number(MAX_PRICE) || (Number(v.price) <= selectedMaxPrice);
    
    // Year comparison
    const matchesYear = year === "All" || docYear === year; 

    // Owner comparison
    const matchesOwner = owner === "All" || docOwners === owner; 
    
    // Kilometer filter: checks if the vehicle's km is <= the selected MAX km
    const matchesKmDriven = Number(v.kilometers) <= kmDriven;
    
    const matchesLocation = location === "All" || docLocation === location.toLowerCase();
    const matchesFuel = fuel === "All" || docFuel.toLowerCase() === fuel.toLowerCase();

    return (
      matchesCategory &&
      matchesType &&
      matchesPrice &&
      matchesBrand &&
      matchesYear &&
      matchesOwner &&
      matchesFuel &&
      matchesLocation
    );
  });
console.log(vehicles,vehicleValue);
  return (
    <>
      {/* 🔹 Filters Section */}
      <div className="p-6 items-center flex flex-wrap justify-center gap-6">
        {/* Category Buttons */}
        <div className="flex flex-wrap gap-2 justify-center">
          {catagoryList.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium shadow ${
                cat === category
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Vehicle Type */}
        <select
          value={vehicleType}
          onChange={(e) => setVehicleType(e.target.value)}
          className="px-4 py-2 border rounded-lg shadow"
        >
          <option value="All">All</option>
          <option value="Bike">Bike</option>
          <option value="Car">Car</option>
          <option value="EV">EV</option>
        </select>

        {/* Brand */}
        <select
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          className="px-4 py-2 border rounded-lg shadow"
        >
          <option value="All">All Brands</option>
          <option value="Hero">Hero</option>
          <option value="Honda">Honda</option>
          <option value="Bajaj">Bajaj</option>
          <option value="Royal Enfield">Royal Enfield</option>
          <option value="Yamaha">Yamaha</option>
          <option value="TVS">TVS</option>
          <option value="Maruti">Maruti</option>
          <option value="Maruti">Ola Electric</option>
          <option value="Maruti">Ather</option>
          <option value="Hyundai">Hyundai</option>
        </select>

        {/* Fuel Type */}
        <select
          value={fuel}
          onChange={(e) => setFuel(e.target.value)}
          className="px-4 py-2 border rounded-lg shadow"
        >
          <option value="All">All Fuel Types</option>
          <option value="Petrol">Petrol</option>
          <option value="Diesel">Diesel</option>
          <option value="CNG">CNG</option>
        </select>

        {/* Price Range */}
        <label>Price Up to:</label>
        <select
          value={priceRange}
          onChange={(e) => setPriceRange(e.target.value)}
          className="px-4 py-2 border rounded-lg shadow"
        >
          <option value={MAX_PRICE}>Up to ₹{Number(MAX_PRICE).toLocaleString('en-US')}</option>
          <option value="4000000">Up to ₹4,000,000</option>
          <option value="3000000">Up to ₹3,000,000</option>
          <option value="2000000">Up to ₹2,000,000</option>
          <option value="1000000">Up to ₹1,000,000</option>
          <option value="500000">Up to ₹500,000</option>
          <option value="200000">Up to ₹200,000</option>
          <option value="100000">Up to ₹100,000</option>
        </select>
        
        {/* Kms Driven - CONVERTED TO SELECT DROPDOWN */}
       

        {/* Year */}
        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="px-4 py-2 border rounded-lg shadow"
        >
          <option value="All">All Years</option>
          <option value="2024">2024</option>
          <option value="2023">2023</option>
          <option value="2022">2022</option>
          <option value="2021">2021</option>
          <option value="2020">2020</option>
          <option value="2019">2019</option>
          <option value="2018">2018</option>
        </select>

        {/* Owner */}
        <select
          value={owner}
          onChange={(e) => setOwner(e.target.value)}
          className="px-4 py-2 border rounded-lg shadow"
        >
          <option value="All">Any Owner</option>
          <option value="1">1st Owner</option>
          <option value="2">2nd Owner</option>
          <option value="3">3rd Owner</option>
        </select>

        {/* Location */}
        <label>Location:</label>
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="px-4 py-2 border rounded-lg shadow"
        >
          {city.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>

        {/* Clear All */}
        <button
          onClick={() => {
            setCategory("All");
            setPriceRange(MAX_PRICE);
            setBrand("All");
            setKmDriven(MAX_KM); // Reset to max km value
            setYear("All");
            setOwner("All");
            setLocation("All");
            setFuel("All");
          }}
          className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
        >
          Clear All
        </button>
      </div>

      {/* 🔹 Listings Section */}
      {loading ? (
        <div className="flex items-center justify-center">
          <Loader />
        </div>
      ) : filteredVehicles.length > 0 ? (
        <div className="p-4 md:p-8 flex flex-wrap justify-center gap-20 shrink-0">
          {filteredVehicles.map((item) => (
            <Card
              key={item.$id}
              image={item.images?.[0]}
              price={item.price}
              title={item.title}
              tag={item.category}
              fav={item.featured}
              desc={item.description}
              driven={`${item.kilometers} km`}
              fuel={item.fuel}
              brand={item.brand}
              location={item.sellerLocation}
              onClick={() => {
                router.push(`/product/${item.$id}`);
              }}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center my-20 px-5">
          <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">
            Listing Not Available
          </h1>
          <p className="text-gray-600 max-w-md mb-6 text-center">
            Sorry, no listings match your current filters. Please adjust your selections.
          </p>
          <Link
            href={"/"}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
          >
            Go To Home
          </Link>
        </div>
      )}
    </>
  );
}

export default function Page() {
  return (
    <div>
      <Navbar />
      <Suspense fallback={<div><Loader /></div>}>
        <ShopContent />
      </Suspense>
      <Footer />
    </div>
  );
}