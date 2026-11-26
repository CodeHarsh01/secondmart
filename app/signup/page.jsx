"use client";
import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { FcGoogle } from "react-icons/fc";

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
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      const user = userCredential.user;

      if (user) {
        if (formData.name) {
          await updateProfile(user, {
            displayName: formData.name,
          });
        }

        await setDoc(doc(db, "userdata", user.uid), {
          uid: user.uid,
          email: formData.email,
          number: formData.number,
          name: formData.name,
          role: formData.role,
          createdAt: new Date().toISOString(),
        });
      }

      router.push("/");
    } catch (error) {
      console.error("Signup error:", error);
      alert(error.message);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      if (user) {
        const userDocRef = doc(db, "userdata", user.uid);
        const docSnap = await getDoc(userDocRef);

        if (!docSnap.exists()) {
          await setDoc(userDocRef, {
            uid: user.uid,
            email: user.email || "",
            name: user.displayName || formData.name || "",
            number: user.phoneNumber || formData.number || "",
            role: formData.role || "user",
            avatar: user.photoURL || "",
            createdAt: new Date().toISOString(),
          });
        }
        router.push("/");
      }
    } catch (error) {
      console.error("Google sign-in error:", error);
      alert(error.message);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        router.push("/");
      }
    });
    return () => unsubscribe();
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
                className={`flex items-center space-x-1 justify-center px-10 py-4 rounded-lg cursor-pointer border-2 transition 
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

          {/* Google Sign In Button */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center gap-3 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition shadow-sm mb-4 cursor-pointer"
          >
            <FcGoogle className="text-2xl" />
            <span>Sign up with Google</span>
          </button>

          {/* Divider */}
          <div className="flex items-center my-2">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="px-3 text-sm text-gray-500 font-medium">OR</span>
            <div className="flex-grow border-t border-gray-300"></div>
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
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 cursor-pointer"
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
