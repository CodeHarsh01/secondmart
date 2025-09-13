"use client";
import { account } from "@/app/appwriteconfig";
import { useState } from "react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // Function to send or resend password recovery link
  const sendRecoveryLink = async () => {
    try {
      setLoading(true);
      await account.createRecovery(
        email,
        "http://localhost:3000/Reset-password" // 👈 change this in production
      );
      setMsg("✅ Password reset link sent to your email!");
    } catch (err) {
      setMsg("❌ Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!email) {
      setMsg("Please enter your email first");
      return;
    }
    await sendRecoveryLink();
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <form
        onSubmit={handleForgotPassword}
        className="bg-white shadow-lg p-6 sm:p-8 rounded-xl w-full max-w-sm"
      >
        <h2 className="text-xl text-center font-semibold mb-4">
          Forgot Password
        </h2>

        {/* Email Input */}
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          className="w-full border border-gray-300 focus:ring-2 focus:ring-blue-400 rounded-lg px-3 py-2 mb-4 outline-none"
        />

        <p className="text-sm text-gray-600 mb-4">
          We’ll send a password reset link to your email.
        </p>

        {/* Resend Link */}
        <p
          onClick={sendRecoveryLink}
          className={`text-sm mb-4 ${
            email
              ? "text-blue-600 cursor-pointer hover:underline"
              : "text-gray-400 cursor-not-allowed"
          }`}
        >
          Resend Link?
        </p>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 disabled:bg-blue-300 transition-colors text-white py-2 rounded-lg"
        >
          {loading ? "Sending..." : "Send Reset Link"}
        </button>

        {/* Message */}
        {msg && (
          <p className="mt-3 text-sm text-center text-gray-700">{msg}</p>
        )}
      </form>
    </div>
  );
}
