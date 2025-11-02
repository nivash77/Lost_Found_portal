import { useEffect, useState } from "react";
import axios from "../api/axiosInstance";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Clock } from "lucide-react";

export default function UserClaims() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch claims for current logged-in user
  useEffect(() => {
    const fetchClaims = async () => {
      try {
        const response = await axios.get("/claims/reported"); // <-- backend route to get user's claims
        setClaims(response.data || []);
      } catch (error) {
        console.error(error);
        alert("❌ Error fetching claims.");
      } finally {
        setLoading(false);
      }
    };

    fetchClaims();
  }, []);

  // ✅ Update claim status (approve/reject)
  const handleStatusUpdate = async (id, newStatus) => {
    try {
      const response = await axios.put(`/claims/${id}/status`, { status: newStatus });
      setClaims((prev) =>
        prev.map((claim) =>
          claim._id === id ? { ...claim, status: response.data.status } : claim
        )
      );
    } catch (error) {
      console.error(error);
      alert("❌ Error updating claim status.");
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="border-4 border-purple-300 border-t-transparent rounded-full w-10 h-10"
        />
      </div>
    );

  return (
    <motion.div
      className="max-w-5xl mx-auto mt-10 px-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-3xl font-semibold text-purple-700 mb-6 text-center">
        My Claims
      </h2>

      {claims.length === 0 ? (
        <motion.div
          className="text-center text-gray-500 bg-white rounded-2xl shadow p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Clock className="mx-auto text-gray-400 mb-3" size={40} />
          <p>No claims found yet.</p>
        </motion.div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {claims.map((claim, index) => (
            <motion.div
              key={claim._id}
              className="bg-white p-5 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow flex flex-col justify-between"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div>
                {/* 🏷️ Item Title */}
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {claim.item?.title || "Unnamed Item"}
                </h3>

                {/* 📝 Claim Description */}
                <p className="text-gray-600 mb-2">{claim.description}</p>

                {/* 🕓 Status Display */}
                <div className="flex items-center gap-2 mt-3">
                  {claim.status === "approved" && (
                    <CheckCircle className="text-green-600" size={18} />
                  )}
                  {claim.status === "rejected" && (
                    <XCircle className="text-red-600" size={18} />
                  )}
                  {claim.status === "pending" && (
                    <Clock className="text-yellow-500" size={18} />
                  )}
                  <span
                    className={`text-sm font-medium px-3 py-1 rounded-full ${
                      claim.status === "approved"
                        ? "bg-green-100 text-green-700"
                        : claim.status === "rejected"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}
                  </span>
                </div>

                {/* 📅 Date */}
                <p className="text-xs text-gray-500 mt-2">
                  {new Date(claim.createdAt).toLocaleString()}
                </p>
              </div>

              {/* ✅ Approve / Reject Buttons */}
              {claim.status === "pending" && (
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleStatusUpdate(claim._id, "approved")}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleStatusUpdate(claim._id, "rejected")}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Reject
                  </button>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
