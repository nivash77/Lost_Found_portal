import { useState } from "react";
import axios from "../api/axiosInstance";

export default function ReportLost() {
  const [form, setForm] = useState({ name: "", location: "", description: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("/lost", form);
    alert("Lost item reported successfully!");
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-blue-700">Report Lost Item</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Item Name" className="w-full border p-2 rounded"
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input type="text" placeholder="Location Lost" className="w-full border p-2 rounded"
          onChange={(e) => setForm({ ...form, location: e.target.value })} />
        <textarea placeholder="Description" className="w-full border p-2 rounded"
          onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <button className="w-full bg-blue-700 text-white py-2 rounded hover:bg-blue-800">
          Submit
        </button>
      </form>
    </div>
  );
}
