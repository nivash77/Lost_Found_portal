import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axiosInstance";

export default function ItemDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const { data } = await axios.get(`/items/${id}`);
        setItem(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchItem();
  }, [id]);

  if (!item) {
    return <div className="text-center mt-10 text-gray-600">Loading item details...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-md mt-6">
      <h2 className="text-3xl font-semibold mb-2 text-blue-700">{item.title}</h2>
      <p className="text-gray-700 mb-4">{item.description}</p>

      <p className="text-sm text-gray-500 mb-2">
        <b>Location:</b> {item.location?.address || "Not specified"}
      </p>

      <p className="text-sm text-gray-500 mb-2">
        <b>Reported By:</b> {item.reportedBy?.name || "Unknown"}
      </p>

      <p className="text-sm text-gray-500 mb-4">
        <b>Status:</b> {item.status}
      </p>

      <div className="mt-4 flex flex-wrap gap-3">
        {item.photos?.length > 0 ? (
          item.photos.map((photo, index) => (
            <img
              key={index}
              src={photo}
              alt={`Item ${index}`}
              className="w-40 h-40 object-cover rounded-lg shadow"
            />
          ))
        ) : (
          <p className="text-gray-400 italic">No photos available</p>
        )}
      </div>
    </div>
  );
}
