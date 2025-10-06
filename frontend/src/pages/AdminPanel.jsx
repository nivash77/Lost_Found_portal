import { useEffect, useState } from "react";
import axios from "../api/axiosInstance";

export default function AdminPanel() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get("/items").then((res) => setItems(res.data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-blue-700">Admin Panel</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((item) => (
          <div key={item._id} className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-semibold text-lg">{item.name}</h3>
            <p>{item.location}</p>
            <p className="text-sm text-gray-500">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
