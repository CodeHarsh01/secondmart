"use client";
import { useRouter } from "next/navigation";
import Card from "./Card";
import { useEffect, useState } from "react";
import { databases } from "../appwriteconfig";
import { Query } from "appwrite";

export default function MostSearchedBikes() {
  const router = useRouter();
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const res = await databases.listDocuments(
          "68b723f00006765dc8bd", 
          "listings",
          [
            Query.equal("featured", "true"), // only featured
            Query.limit(3)                 // only 3 docs
          ]
        );
        setVehicles(res.documents);
      } catch (err) {
        console.error("Error fetching vehicles:", err);
      }
    };
    fetchVehicles();
  }, []);

  return (
    <section className="w-full py-12">
      <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-6">
        The Most Searched Vehicles
      </h2>

      <div className="py-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 place-items-center gap-10">
        {vehicles && vehicles.map((v) => (
          <Card
            key={v.$id}
            image={v.images[0]}
            fav={v.featured}
            price={v.price}
            title={v.title}
            desc={v.description}
            tag={v.category}
            driven={`${v.kilometers} km`}
            fuel={v.fuel}
            onClick={() => router.push(`/product/${v.$id}`)}
          />
        ))}
      </div>
    </section>
  );
}
