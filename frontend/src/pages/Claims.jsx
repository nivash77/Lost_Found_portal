import { useEffect, useState } from "react";
import axios from "../api/axiosInstance";

export default function UserClaims() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClaims = async () => {
      try {
        const response = await axios.get("/claims"); // backend returns user-specific claims
        setClaims(response.data);
      } catch (error) {
        console.error(error);
        alert("❌ Error fetching claims.");
      } finally {
        setLoading(false);
      }
    };
    fetchClaims();
  }, []);

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      const response = await axios.put(`/claims/${id}/status`, { status: newStatus });
      setClaims((prev) =>
        prev.map((claim) => (claim._id === id ? { ...claim, status: response.data.status } : claim))
      );
      alert(`Claim status updated to "${newStatus}"`);
    } catch (error) {
      console.error(error);
      alert("❌ Error updating claim status.");
    }
  };

  if (loading) return <p className="text-center mt-6">Loading your claims...</p>;

  return (
    <div className="max-w-3xl mx-auto mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-purple-700">My Claims</h2>
      {claims.length === 0 ? (
        <p>No claims found.</p>
      ) : (
        <div className="space-y-4">
          {claims.map((claim) => (
            <div key={claim._id} className="border p-4 rounded shadow flex flex-col gap-2">
              <p><strong>Item:</strong> {claim.item?.title || claim.item?._id}</p>
              <p><strong>Description:</strong> {claim.description}</p>
              <p><strong>Status:</strong> {claim.status}</p>
              <p><strong>Created At:</strong> {new Date(claim.createdAt).toLocaleString()}</p>

              {/* Only allow updating if claim is pending */}
              {claim.status === "pending" && (
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => handleStatusUpdate(claim._id, "approved")}
                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                  >
                    Mark as Approved
                  </button>
                  <button
                    onClick={() => handleStatusUpdate(claim._id, "rejected")}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                  >
                    Cancel Claim
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
