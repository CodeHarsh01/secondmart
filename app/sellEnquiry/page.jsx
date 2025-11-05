"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { databases } from "../appwriteconfig";
import { ID } from "appwrite";
import Loader from "../components/Loader";

const CLOUD_NAME = "dsqsru7hu";
const UPLOAD_PRESET = "xlgvvuak";

export default function SellVehicleForm() {
  const [formData, setFormData] = useState({
    vehicleType: "Bike",
    name: "",
    email: "",
    phone: "",
    brand: "",
    location: "",
    vnumber: "",
    model: "",
    year: "",
    kilometers: "",
    price: "",
    message: "",
    image: null,
  });

  const [loading, setLoading] = useState(true);
  const [btnLoading, setBtnLoading] = useState(false);

  setTimeout(() => setLoading(false), 500);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBtnLoading(true);

    try {
      let imageUrl = "";

      // Step 1️⃣ Upload image to Cloudinary
      if (formData.image) {
        const data = new FormData();
        data.append("file", formData.image);
        data.append("upload_preset", UPLOAD_PRESET);
        data.append("cloud_name", CLOUD_NAME);

        const res = await fetch(
          `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
          { method: "POST", body: data }
        );
        const cloudinaryData = await res.json();
        imageUrl = cloudinaryData.secure_url;
      }

      // Step 2️⃣ Save details to Appwrite
       await databases.createDocument(
        "68b723f00006765dc8bd", // databaseId
        "sellenquiry", // collectionId
        ID.unique(),
        {
          vehicleType: formData.vehicleType,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          brand: formData.brand,
          location: formData.location,
          vnumber: formData.vnumber,
          model: formData.model,
          year: formData.year,
          kilometers: formData.kilometers,
          price: formData.price,
          message: formData.message,
          imageUrl,
        }
      );

      // Step 3️⃣ Open WhatsApp with details
      sendToWhatsApp(imageUrl);

      alert("Form submitted successfully!");
    } catch (err) {
      console.error("Error:", err);
      alert("Error submitting form. Please try again.");
    } finally {
      setBtnLoading(false);
    }
  };

  const sendToWhatsApp = (imageUrl) => {
    const phoneNumber = "7880785069";
    const text = `
*${formData.vehicleType} Details*
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Brand: ${formData.brand}
Location: ${formData.location}
Vehicleno: ${formData.vnumber}
Model: ${formData.model}
Year: ${formData.year}
Kilometers Driven: ${formData.kilometers}
Expected Price: ₹${formData.price}
Additional Details: ${formData.message}
Image: ${imageUrl}
`;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

    alert("Redirecting to WhatsApp...");
    window.open(url, "_blank");

    // Reset form after sending
    setFormData({
      vehicleType: "Bike",
      name: "",
      email: "",
      phone: "",
      brand: "",
      location: "",
      model: "",
      year: "",
      kilometers: "",
      price: "",
      message: "",
      image: null,
    });
  };

  return (
    <>
      <Navbar />
      <section className="w-full py-12">
        <div className="w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-8">
          {/* Left Info Section */}
          <div>
            <h2 className="text-3xl font-semibold mb-4">
              Sell Your {formData.vehicleType}
            </h2>
            <p className="text-gray-600 mb-6">
              Ready to sell your {formData.vehicleType.toLowerCase()}? Fill out
              the form and we’ll connect you with interested buyers quickly.
            </p>
            <ul className="space-y-4 text-gray-700">
              <li>✔ Provide accurate details.</li>
              <li>✔ Mention expected price.</li>
              <li>✔ Add valid contact info for quick response.</li>
            </ul>
          </div>

          {/* Right Form Section */}
          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="text-2xl font-semibold mb-4">
              {formData.vehicleType} Details
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {["Bike", "Car"].map((type) => (
                  <label
                    key={type}
                    className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition ${
                      formData.vehicleType === type
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-300 bg-white"
                    }`}
                  >
                    <input
                      type="radio"
                      name="vehicleType"
                      value={type}
                      checked={formData.vehicleType === type}
                      onChange={handleChange}
                      className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="font-medium">{type}</span>
                  </label>
                ))}
              </div>

              {["name", "email", "phone"].map((field) => (
                <input
                  key={field}
                  type={field === "email" ? "email" : "text"}
                  name={field}
                  placeholder={`Your ${
                    field.charAt(0).toUpperCase() + field.slice(1)
                  }`}
                  value={formData[field]}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-2 outline-none"
                  required
                />
              ))}

              <input
                type="text"
                name="brand"
                placeholder={`${formData.vehicleType} Brand`}
                value={formData.brand}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 outline-none"
                required
              />

              {/* ✅ Fixed: Correct name for location */}
              <input
                type="text"
                name="location"
                placeholder="Location"
                value={formData.location}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 outline-none"
                required
              />
              <input
                type="text"
                name="vnumber"
                placeholder="vehicle Number"
                value={formData.vnumber}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 outline-none"
                required
              />

              <input
                type="text"
                name="model"
                placeholder={`${formData.vehicleType} Model`}
                value={formData.model}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 outline-none"
                required
              />

              <input
                type="number"
                name="year"
                placeholder="Manufacture Year"
                value={formData.year}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 outline-none"
              />

              <input
                type="number"
                name="kilometers"
                placeholder="Kilometers Driven"
                value={formData.kilometers}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 outline-none"
              />

              <input
                type="number"
                name="price"
                placeholder="Expected Price (₹)"
                value={formData.price}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 outline-none"
              />

              <textarea
                name="message"
                placeholder="Additional Details"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full border rounded-lg px-4 py-2 outline-none"
              ></textarea>

              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 outline-none"
              />

              <div className="flex items-center gap-2 my-5">
                <input type="checkbox" id="vehicle3" name="vehicle3" required />
                <label htmlFor="vehicle3">I accept all the </label>
                <a href="/T&C" className="text-blue-600">
                  Terms & Conditions
                </a>
              </div>

              <button
                type="submit"
                disabled={btnLoading}
                className={`w-full py-3 rounded-lg font-semibold text-white transition ${
                  btnLoading ? "bg-blue-400" : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {btnLoading ? "Uploading..." : "Submit"}
              </button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
