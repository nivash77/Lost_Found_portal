import { useEffect, useState } from "react";
import axios from "../api/axiosInstance";

export default function Claims() {
  const [claims, setClaims] = useState([]);

  useEffect(() => {
    const fetchClaims = async () => {
      try {
        const { data } = await axios.get("/claims");
        setClaims(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchClaims();
  }, []);

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-indigo-700">Your Claims</h2>
      {claims.length === 0 ? (
        <p className="text-gray-600">No claims yet.</p>
      ) : (
        <ul className="space-y-4">
          {claims.map((claim) => (
            <li key={claim._id} className="border p-4 rounded-lg shadow-sm">
              <p>
                <b>Item:</b> {claim.item?.title || "Unknown"}
              </p>
              <p>
                <b>Status:</b>{" "}
                <span
                  className={`font-semibold ${
                    claim.status === "approved"
                      ? "text-green-600"
                      : claim.status === "rejected"
                      ? "text-red-600"
                      : "text-yellow-600"
                  }`}
                >
                  {claim.status}
                </span>
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
