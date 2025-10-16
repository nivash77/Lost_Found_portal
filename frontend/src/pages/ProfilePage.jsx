
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "../api/axiosInstance";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await axios.get(`/users/${user._id}`);
        setProfile(data);
      } catch (error) {
        console.error(error);
        alert("❌ Error fetching profile.");
      }
    };
    if (user) fetchProfile();
  }, [user]);

  if (!profile) {
    return <div className="text-center mt-10 text-gray-600">Loading profile...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-md mt-6">
      <h2 className="text-3xl font-semibold mb-4 text-blue-700">My Profile</h2>
      <div className="space-y-4">
        <p><strong>Name:</strong> {profile.name}</p>
        <p><strong>Email:</strong> {profile.email}</p>
        <p><strong>Role:</strong> {profile.role || "User"}</p>
        <p><strong>Claims Submitted:</strong> {profile.claims?.length || 0}</p>
        <p><strong>Items Reported:</strong> {profile.reportedItems?.length || 0}</p>
        <button
          onClick={logout}
          className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
