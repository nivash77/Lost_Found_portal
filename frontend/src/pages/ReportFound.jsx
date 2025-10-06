import { useState } from "react";
import axios from "../api/axiosInstance";

export default function ReportFound({ userId }) { // pass logged-in userId as prop
  const [form, setForm] = useState({
    title: "",
    locationId: "",
    description: "",
    photos: [],
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setForm({ ...form, photos: Array.from(e.target.files) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("locationId", form.locationId);
      formData.append("description", form.description);
      formData.append("type", "found"); // always found for this form
      formData.append("reportedBy", userId); // pass logged-in user ID
      form.photos.forEach((file) => formData.append("photos", file));

      await axios.post("/items", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("✅ Found item reported successfully!");
      setForm({ title: "", locationId: "", description: "", photos: [] });
    } catch (error) {
      console.error(error);
      alert("❌ Error submitting form. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-green-700">Report Found Item</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Item Title"
          value={form.title}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="text"
          name="locationId"
          placeholder="Location ID"
          value={form.locationId}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="file"
          multiple
          onChange={handleFileChange}
          className="w-full border p-2 rounded bg-gray-50"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800 transition-all"
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
}
