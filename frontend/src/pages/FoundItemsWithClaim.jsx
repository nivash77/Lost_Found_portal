import { useEffect, useState } from "react";
import axios from "../api/axiosInstance";

export default function FoundItemsWithClaim({ userId }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [claimingItemId, setClaimingItemId] = useState(null); // which item is being claimed
  const [description, setDescription] = useState("");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await axios.get("/items/found/pending-claimed");
        setItems(response.data);
      } catch (error) {
        console.log(error);
        alert(" Error fetching items.");
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  const handleCreateClaim = async (itemId) => {
    if (!description.trim()) {
      alert("Please enter a description for your claim.");
      return;
    }
    try {
      await axios.post("/claims", { itemId, description });
      alert("✅ Claim created successfully!");
      setDescription("");
      setClaimingItemId(null);
    } catch (error) {
      console.error(error);
      alert("❌ Error creating claim.");
    }
  };

  if (loading) return <p className="text-center mt-6">Loading items...</p>;

  return (
    <div className="max-w-5xl mx-auto mt-6 grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {items.length === 0 && <p>No found items available.</p>}
      {items.map((item) => (
        <div key={item._id} className="border p-4 rounded shadow flex flex-col gap-2 bg-white">
          <h3 className="font-semibold text-lg">{item.title}</h3>
          <p><strong>Description:</strong> {item.description}</p>
          <p><strong>Location:</strong> {item.location?.name || "N/A"}</p>
          {/* <p><strong><Address>{item.location?.address}</Address></strong></p> */}
          <p><strong>Status:</strong> {item.status}</p>
          {item.photos && item.photos.length > 0 && (
            <div className="flex gap-2 overflow-x-auto">
              {item.photos.map((photo, idx) => (
                <img key={idx} src={photo} alt="item" className="w-20 h-20 object-cover rounded" />
              ))}
            </div>
          )}

          {/* Claim section */}
          {claimingItemId === item._id ? (
            <div className="flex flex-col gap-2 mt-2">
              <textarea
                placeholder="Enter claim description"
                className="border p-2 rounded"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <div className="flex gap-2">
                <button
                  onClick={() => handleCreateClaim(item._id)}
                  className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                >
                  Submit Claim
                </button>
                <button
                  onClick={() => setClaimingItemId(null)}
                  className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setClaimingItemId(item._id)}
              className="bg-purple-700 text-white px-3 py-1 rounded hover:bg-purple-800 mt-2"
            >
              Create Claim
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
