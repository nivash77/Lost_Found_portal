import { useState, useEffect } from "react";
import axios from "../api/axiosInstance";
import { PencilIcon } from "@heroicons/react/24/solid";

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);          // Original profile from backend
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [editMode, setEditMode] = useState(false);       // Full form edit mode
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    profileImageFile: null,  // file for new image
  });

  const token = localStorage.getItem("token");

  // Fetch user profile from backend
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("/users/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log(res);
        setProfile(res.data);
        setFormData({
          name: res.data.name,
          email: res.data.email,
          password: "",
          profileImageFile: null,
        });
      } catch (err) {
        setError("Failed to load profile.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [token]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "profileImageFile") {
      setFormData((prev) => ({ ...prev, profileImageFile: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSave = async () => {
    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      if (formData.password) data.append("password", formData.password);
      if (formData.profileImageFile) data.append("profileImage", formData.profileImageFile);

      const res = await axios.put("/users/me", data, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setProfile(res.data.user);  // update profile from backend
      setEditMode(false);
      setFormData((prev) => ({ ...prev, password: "", profileImageFile: null }));
      alert("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Error updating profile.");
    }
  };

  const handleCancel = () => {
    setEditMode(false);
    setFormData({
      name: profile.name,
      email: profile.email,
      password: "",
      profileImageFile: null,
    });
  };

  if (loading) return <p className="text-center mt-10 text-gray-500">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-600">{error}</p>;

  return (
    <div className="min-h-screen flex justify-center items-start bg-gray-100 py-10 px-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-xl p-8">
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-8">Your Profile</h2>

        {/* Profile Image */}
        <div className="flex justify-center mb-6 relative">
          <img
            src={
              formData.profileImageFile
                ? URL.createObjectURL(formData.profileImageFile)
                : profile.profileImage || "/default-avatar.png"
            }
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover border-4 border-indigo-500 shadow-md"
          />
          {editMode && (
            <label className="absolute bottom-0 right-0 bg-indigo-600 rounded-full p-2 cursor-pointer shadow-md hover:bg-indigo-700 transition">
              <PencilIcon className="h-5 w-5 text-white" />
              <input type="file" name="profileImageFile" accept="image/*" className="hidden" onChange={handleChange} />
            </label>
          )}
        </div>

        {/* User Details Form */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-700">Name</span>
            {editMode ? (
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64"
              />
            ) : (
              <span className="text-gray-800">{profile.name}</span>
            )}
          </div>

          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-700">Email</span>
            {editMode ? (
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64"
              />
            ) : (
              <span className="text-gray-800">{profile.email}</span>
            )}
          </div>

          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-700">Role</span>
            <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 font-medium">
              {profile.role}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-700">Password</span>
            {editMode ? (
              <input
                type="password"
                name="password"
                placeholder="New password"
                value={formData.password}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64"
              />
            ) : (
              <span className="text-gray-800">********</span>
            )}
          </div>

          {/* Buttons */}
          {editMode ? (
            <div className="flex justify-end space-x-3 mt-4">
              <button
                className="bg-gray-300 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-400"
                onClick={handleCancel}
              >
                Cancel
              </button>
              <button
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
                onClick={handleSave}
              >
                Save
              </button>
            </div>
          ) : (
            <div className="flex justify-end mt-4">
              <button
                className="flex items-center bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
                onClick={() => setEditMode(true)}
              >
                <PencilIcon className="h-5 w-5 mr-2" />
                Edit Profile
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
