"use client";
import { useState } from "react";
import Link from "next/link";
import { auth, db } from "@/lib/firebase";
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { FcGoogle } from "react-icons/fc";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });
  const router = useRouter();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      const res = await signInWithEmailAndPassword(
        auth,
        credentials.email,
        credentials.password
      );
      if (res) {
        router.push("/");
      }
    } catch (error) {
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
            name: user.displayName || "",
            number: user.phoneNumber || "",
            role: "user",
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

  return (
    <div className="flex items-center justify-center min-h-screen px-4 ">
      <div className="flex flex-col md:flex-row w-full max-w-4xl bg-white rounded-2xl md:shadow-xl overflow-hidden">
        
        {/* Left Section (Form) */}
        <div className="w-full md:w-1/2 p-5 md:p-8 flex flex-col justify-center">
          <h2 className="text-2xl w-full font-bold text-gray-900 text-center mb-6">
            Login to <span className="text-blue-600">Secondmart</span>
          </h2>

          {/* Google Sign In Button */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center gap-3 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition shadow-sm mb-4 cursor-pointer"
          >
            <FcGoogle className="text-2xl" />
            <span>Sign in with Google</span>
          </button>

          {/* Divider */}
          <div className="flex items-center my-2">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="px-3 text-sm text-gray-500 font-medium">OR</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={credentials.email}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:ring focus:ring-blue-300"
              required
            />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={credentials.password}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:ring focus:ring-blue-300"
              required
            />
            <div className="flex items-center mt-2">
              <input
                type="checkbox"
                className="mr-2"
                onClick={() => setShowPassword(!showPassword)}
              />
              <span className="text-sm text-gray-700">Show Password</span>
            </div>
            <div>
              <a
                href="/signup/Recovery"
                className="text-sm text-blue-600 hover:underline"
              >
                Forgot password?
              </a>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 cursor-pointer"
            >
              Sign In
            </button>
          </form>

          <p className="mt-6 text-center text-gray-600 text-sm">
            Don’t have an account?{" "}
            <Link href="/signup" className="text-blue-600 hover:underline">
              Create one
            </Link>
          </p>
        </div>

        {/* Right Section (Illustration) */}
        <div className="hidden md:flex w-1/2 items-center justify-center ">
          <img
            src="/loginimg.png"
            alt="Illustration"
            className="max-w-md object-contain"
          />
        </div>
      </div>
    </div>
  );
}
