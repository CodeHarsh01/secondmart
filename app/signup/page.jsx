"use client";
import { useEffect, useState } from "react";
import { account, databases } from "../appwriteconfig";
import { ID } from "appwrite";
import { useRouter } from "next/navigation";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    role: "user",
    name: "",
    email: "",
    number: "",
    password: "",
  });
  const router = useRouter();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRoleChange = (e) => {
    setFormData({ ...formData, role: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const user = await account.create(
        ID.unique(),
        formData.email,
        formData.password,
        formData.name
      );

      if (user.$id) {
        await databases.createDocument(
          "68b723f00006765dc8bd", // databaseId
          "userdata",             // collectionId
          ID.unique(),
          {
            email: formData.email,
            number: formData.number,
            name: formData.name,
            role: formData.role,
          }
        );
      }

      await account.createEmailPasswordSession(
        formData.email,
        formData.password
      );
      router.push("/");
    } catch (error) {
      console.error("Signup error:", error);
      alert(error.message);
    }
  };

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const auth = await account.get();
        if (auth.$id) {
          router.push("/");
        }
      } catch (error) {
        console.log("No active session", error.message);
      }
    };
    checkAuth();
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="flex flex-col md:flex-row w-full max-w-4xl bg-white rounded-2xl md:shadow-xl overflow-hidden">
        
        {/* Left Section (Form) */}
        <div className="w-full md:w-1/2 p-5 md:p-8 flex flex-col justify-center">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">
            Create your <span className="text-blue-600">Secondmart</span> Account
          </h2>

          {/* Role Selection */}
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 justify-around mb-6">
            {["user", "dealer"].map((role) => (
              <label
                key={role}
                className={`flex items-center space-x-1  justify-center px-10 py-4 rounded-lg cursor-pointer border-2 transition 
                  ${formData.role === role
                    ? "border-blue-600 bg-blue-50 text-blue-600 font-semibold"
                    : "border-gray-300 text-gray-700"
                  }`}
              >
                <input
                  type="radio"
                  name="role"
                  value={role}
                  checked={formData.role === role}
                  onChange={handleRoleChange}
                  className="hidden"
                />
                <span className="capitalize">{role}</span>
              </label>
            ))}
          </div>

          {/* Signup Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg focus:ring focus:ring-blue-300"
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg focus:ring focus:ring-blue-300"
            />
            <input
              type="tel"
              name="number"
              placeholder="Phone Number"
              value={formData.number}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg focus:ring focus:ring-blue-300"
            />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg focus:ring focus:ring-blue-300"
            />
            <div className="flex items-center mt-2">
              <input
                type="checkbox"
                className="mr-2"
                onClick={() => setShowPassword(!showPassword)}
              />
              <span className="text-sm text-gray-700">Show Password</span>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
            >
              Sign Up
            </button>
          </form>

          <p className="mt-6 text-center text-gray-600 text-sm">
            Already have an account?{" "}
            <a href="/signup/login" className="text-blue-600 hover:underline">
              Sign In
            </a>
          </p>
        </div>

        {/* Right Section (Illustration) */}
        <div className="hidden md:flex w-1/2 items-center justify-center">
          <img
            src="/Signupimg.png"
            alt="Illustration"
            className="max-w-md"
          />
        </div>
      </div>
    </div>
  );
}
