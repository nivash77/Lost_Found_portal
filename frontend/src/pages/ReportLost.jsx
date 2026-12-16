import { useState, useEffect } from "react";
import axios from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import MapModal from "./MapModal";

export default function ReportLost({ userId }) {
  const [form, setForm] = useState({
    title: "",
    locationId: "",
    description: "",
    photos: [],
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showMapModal, setShowMapModal] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [googleMapsAPIKey, setGoogleMapsAPIKey] = useState(null);

  const navigate = useNavigate();

  // Fetch Google Maps API key from backend
  useEffect(() => {
    const fetchAPIKey = async () => {
      try {
        const res = await axios.get("/config/google-maps-key");
        setGoogleMapsAPIKey(res.data.googleMapsAPIKey);
      } catch (err) {
        console.error("Failed to fetch Google Maps API key", err);
      }
    };
    fetchAPIKey();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setForm({ ...form, photos: Array.from(e.target.files) });
  };

  const handleLocationSelect = (location) => {
    setForm({ ...form, locationId: location._id });
    setSelectedLocation(location);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.locationId) {
      alert("Please select a location.");
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("locationId", form.locationId);
      formData.append("description", form.description);
      formData.append("type", "lost");
      formData.append("userId", userId);
      form.photos.forEach((file) => formData.append("photos", file));

      await axios.post("/items", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessage("✅ Lost item reported successfully!");
      setIsSuccess(true);
      setForm({ title: "", locationId: "", description: "", photos: [] });
      setSelectedLocation(null);
      navigate("/");
    } catch (error) {
      console.error(error);
      setMessage("❌ Error submitting form.");
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-blue-900 py-6 px-4">
      <div className="max-w-xl w-full bg-white p-6 rounded-xl shadow-2xl transition-all duration-300 hover:shadow-3xl transform hover:-translate-y-1">
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-5 tracking-tight">
          Report Lost Item
        </h2>

        {message && (
          <div
            className={`p-3 mb-6 rounded-lg text-center font-semibold text-sm ${
              isSuccess ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Title */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Item Title</label>
            <input
              type="text"
              name="title"
              placeholder="e.g., Black iPhone 13 Pro"
              value={form.title}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 shadow-sm text-base"
              required
            />
          </div>

          {/* Location Button */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <button
              type="button"
              onClick={() => setShowMapModal(true)}
              className="w-full py-3 rounded-lg font-bold text-white bg-blue-700 hover:bg-blue-800 transition duration-200"
            >
              {selectedLocation ? selectedLocation.name : "Select Location on Map"}
            </button>
          </div>

          {/* Description */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              name="description"
              placeholder="Detailed description"
              value={form.description}
              onChange={handleChange}
              rows={4}
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 shadow-sm resize-y text-base"
              required
            />
          </div>

          {/* Photos */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">Upload Photos</label>
            <input
              type="file"
              multiple
              onChange={handleFileChange}
              className="w-full text-base text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-base file:font-semibold file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200 transition duration-150"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading || !form.locationId}
            className={`w-full py-3 rounded-lg font-bold text-white transition-all duration-200 shadow-lg text-lg ${
              loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-700 hover:bg-blue-800 hover:shadow-xl"
            }`}
          >
            {loading ? "Submitting..." : "Submit Lost Report"}
          </button>
        </form>
      </div>

      {/* Map Modal */}
      {showMapModal && googleMapsAPIKey && (
       <MapModal
  googleMapsAPIKey={googleMapsAPIKey}
  onClose={() => setShowMapModal(false)}
  onSelectLocation={(location) => {
    setForm({ ...form, locationId: location._id });
    setSelectedLocation(location);
  }}
/>

      )}
    </div>
  );
}
