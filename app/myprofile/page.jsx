"use client";
import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import Loader from "../components/Loader";

export default function MyProfile() {
  const [user, setUser] = useState(null);
  const [extraData, setExtraData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        setUser(null);
        setLoading(false);
        return;
      }

      setUser(currentUser);
      try {
        const userDocRef = doc(db, "userdata", currentUser.uid);
        const docSnap = await getDoc(userDocRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setExtraData(data);
          setFormData({
            name: data.name || currentUser.displayName || "",
            number: data.number || "",
            role: data.role || "User",
          });
        } else {
          setFormData({
            name: currentUser.displayName || "",
            number: "",
            role: "User",
          });
        }
      } catch (err) {
        console.log("Error fetching user profile data:", err.message);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const saveProfile = async () => {
    try {
      const updateData = {
        name: formData.name,
        number: formData.number,
        role: formData.role,
        email: user.email,
        updatedAt: new Date().toISOString(),
      };

      await setDoc(doc(db, "userdata", user.uid), updateData, { merge: true });
      setExtraData({ ...extraData, ...updateData });
      setIsEditing(false);
    } catch (err) {
      console.error("Update failed:", err.message);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      window.location.href = "/signup/login";
    } catch (err) {
      console.error("Logout failed:", err.message);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <Loader/>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="h-screen flex flex-col justify-center items-center">
        <h2 className="text-xl font-bold">You’re not logged in</h2>
        <a
          href="/signup/login"
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Go to Login
        </a>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50 flex justify-center items-center p-4 sm:p-6 lg:p-8">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-2xl p-4 sm:p-6 lg:p-8">
        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
          <img
            src={
              extraData?.avatar ||
              user?.photoURL ||
              "https://ui-avatars.com/api/?name=" + encodeURIComponent(formData?.name || extraData?.name || user?.displayName || "User")
            }
            alt="Profile"
            className="w-20 h-20 rounded-full border object-cover"
          />
          <div>
            <h2 className="text-2xl text-center sm:text-left font-bold">
              {formData?.name || extraData?.name || user?.displayName || "User"}
            </h2>
            <p className="text-gray-600">{user.email}</p>
          </div>
        </div>

        {/* Profile Fields */}
        <div className="grid grid-cols-1 gap-4">
          <div>
            <p className="font-semibold">Full Name</p>
            {isEditing ? (
              <input
                type="text"
                name="name"
                value={formData.name || ""}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1"
              />
            ) : (
              <p className="text-gray-600">{extraData?.name || user?.displayName || "Not set"}</p>
            )}
          </div>

          <div>
            <p className="font-semibold">Phone</p>
            {isEditing ? (
              <input
                type="text"
                name="number"
                value={formData.number || ""}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1"
              />
            ) : (
              <p className="text-gray-600">{extraData?.number || "Not set"}</p>
            )}
          </div>

          <div>
            <p className="font-semibold">Role</p>
            {isEditing ? (
              <input
                type="text"
                name="role"
                value={formData.role || ""}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1"
              />
            ) : (
              <p className="text-gray-600">{extraData?.role || "User"}</p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex gap-4">
          {isEditing ? (
            <>
              <button
                onClick={saveProfile}
                className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="flex-1 bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                Edit Profile
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
