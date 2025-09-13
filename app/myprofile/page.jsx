"use client";
import { useEffect, useState } from "react";
import { account, databases } from "@/app/appwriteconfig";
import Loader from "../components/Loader";

export default function MyProfile() {
  const [user, setUser] = useState(null);
  const [extraData, setExtraData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});

  const databaseId = "68b723f00006765dc8bd";
  const collectionId = "userdata";

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const currentUser = await account.get();
        setUser(currentUser);

        try {
          const res = await databases.listDocuments(databaseId, collectionId);
          const found = res.documents.find(
            (doc) => doc.email === currentUser.email
          );
          if (found) {
            setExtraData(found);
            setFormData({
              name: found.name || "",
              number: found.number || "",
              role: found.role || "User",
            });
          }
        } catch (err) {
          console.log("No extra data found:", err.message);
        }
      } catch (err) {
        console.error("Not logged in:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const saveProfile = async () => {
    try {
      // ✅ Only include valid fields
      const updateData = {
        name: formData.name,
        number: formData.number,
        role: formData.role,
      };

      await databases.updateDocument(databaseId, collectionId, extraData.$id, updateData);
      setExtraData({ ...extraData, ...updateData });
      setIsEditing(false);
    } catch (err) {
      console.error("Update failed:", err.message);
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
              "https://ui-avatars.com/api/?name=" + (extraData?.name || "User")
            }
            alt="Profile"
            className="w-20 h-20 rounded-full border"
          />
          <div>
            <h2 className="text-2xl text-center sm:text-left font-bold">
              {extraData?.name || "User"}
            </h2>
            <p className="text-gray-600">{user.email}</p>
          </div>
        </div>

        {/* Profile Fields */}
        <div className="grid grid-cols-1  gap-4">
          <div>
            <p className="font-semibold">Full Name</p>
            {isEditing ? (
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1"
              />
            ) : (
              <p className="text-gray-600">{extraData?.name || "Not set"}</p>
            )}
          </div>

          <div>
            <p className="font-semibold">Phone</p>
            {isEditing ? (
              <input
                type="text"
                name="number"
                value={formData.number}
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
                value={formData.role}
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
                onClick={async () => {
                  await account.deleteSession("current");
                  window.location.href = "/signup/login";
                }}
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
