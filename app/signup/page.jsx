"use client";
import { useEffect, useState } from "react";
import { account, databases } from "../appwriteconfig";
import { ID } from "appwrite";
import { useRouter } from "next/navigation";

export default function Signup() {
  const [formData, setFormData] = useState({
    role: "user",
    name: "",
    email: "",
    number: "",
    password: "",
  });
  const router = useRouter()
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRoleChange = (e) => {
    setFormData({ ...formData, role: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      // 1. Create User in Appwrite Auth (Signup)
      const user = await account.create(
        ID.unique(),
        formData.email,
        formData.password,
        formData.name
      );
  
      // 2. Save extra details in Database (like number & role)
      if (user.$id) {
        const saveUser = await databases.createDocument(
          "68b723f00006765dc8bd", // databaseId
          "userdata",             // collectionId
          ID.unique(),            // documentId
          {
            email: formData.email,
            number: formData.number,
            name: formData.name,
            role: formData.role,
          }
        );
  ;
      }
  
      // 3. Optional: Auto login user after signup
      await account.createEmailPasswordSession(formData.email, formData.password);
      router.push('/')
    } catch (error) {
      console.error("Signup error:", error);
      alert(error.message);
    }
  };
  
  // authenticate user 
  useEffect(() => {
    const user = async () => {
      try {
        const auth = await account.get();
        if(auth.$id){
          router.push('/')
        } 
        router.push('/')
      } catch (error) {
        console.log("No active session", error.message);
      }
    };
  
    user();
  }, []);
  
  
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>

        {/* Role Selection */}
        <div className="flex justify-between  mb-6">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="radio"
              name="role"
              value="user"
              checked={formData.role === "user"}
              onChange={handleRoleChange}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500  border-gray-300"
            />
            <span className="text-sm font-medium">User</span>
          </label>

          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="radio"
              name="role"
              value="dealer"
              checked={formData.role === "dealer"}
              onChange={handleRoleChange}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
            />
            <span className="text-sm font-medium">Dealer</span>
          </label>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Phone Number</label>
            <input
              type="tel"
              name="number"
              value={formData.number}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Sign Up
          </button>
        </form>

        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <a href="/signup/login" className="text-blue-600 hover:underline">
            Already have an account? Login
          </a>
        </p>
      </div>
    </div>
  );
}
