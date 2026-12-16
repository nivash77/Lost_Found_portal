import { useEffect, useState } from "react";
import axios from "../api/axiosInstance";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Clock } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function UserClaims() {
  const { user } = useAuth();
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingClaimId, setLoadingClaimId] = useState(null); // Track which claim is being updated

  // ✅ Fetch claims based on user role
  useEffect(() => {
    const fetchClaims = async () => {
      try {
        if (user?.role === "admin") {
          const response = await axios.get("/claims/all"); // Admin sees all claims
          setClaims(response.data || []);
        } else {
          // Non-admin: could fetch user's claims or show empty
          setClaims([]);
        }
      } catch (error) {
        console.error(error);
        alert("❌ Error fetching claims.");
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchClaims();
    }
  }, [user]);

  // ✅ Update claim status (approve/reject)
  const handleStatusUpdate = async (id, newStatus) => {
    setLoadingClaimId(id); // Show loading for this claim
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
    } finally {
      setLoadingClaimId(null); // Hide loading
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
        {user?.role === "admin" ? "All Claims" : "Access Denied"}
      </h2>

      {claims.length === 0 ? (
        <motion.div
          className="text-center text-gray-500 bg-white rounded-2xl shadow p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Clock className="mx-auto text-gray-400 mb-3" size={40} />
          <p>{user?.role === "admin" ? "No claims found." : "You do not have permission to view claims."}</p>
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

                {/* Admin Votes */}
                {claim.adminVotes && claim.adminVotes.length > 0 && (
                  <div className="mt-3">
                    <p className="text-sm font-medium text-gray-700">Admin Votes:</p>
                    <ul className="text-xs text-gray-600">
                      {claim.adminVotes.map((vote, idx) => (
                        <li key={idx}>
                          {vote.admin?.name || 'Unknown'}: {vote.vote} ({new Date(vote.timestamp).toLocaleString()})
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* ✅ Approve / Reject Buttons */}
              {user?.role === "admin" && claim.status === "pending" && (
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleStatusUpdate(claim._id, "approved")}
                    disabled={claim.adminVotes?.some(v => v.admin?._id === user._id) || loadingClaimId === claim._id}
                    className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-3 py-1.5 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    {loadingClaimId === claim._id ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 0.8 }}
                          className="border-2 border-white border-t-transparent rounded-full w-4 h-4"
                        />
                        <span>Approving...</span>
                      </>
                    ) : (
                      "Approve"
                    )}
                  </button>
                  <button
                    onClick={() => handleStatusUpdate(claim._id, "rejected")}
                    disabled={claim.adminVotes?.some(v => v.admin?._id === user._id) || loadingClaimId === claim._id}
                    className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white px-3 py-1.5 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    {loadingClaimId === claim._id ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 0.8 }}
                          className="border-2 border-white border-t-transparent rounded-full w-4 h-4"
                        />
                        <span>Rejecting...</span>
                      </>
                    ) : (
                      "Reject"
                    )}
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
