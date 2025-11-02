import { useState } from "react";
import axios from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import MapModal from "./MapModal"; // Make sure MapModal is in the same folder

export default function ReportFound({ userId, googleMapsAPIKey }) {
  const [form, setForm] = useState({
    title: "",
    locationId: "",
    description: "",
    photos: [],
  });
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [showMapModal, setShowMapModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setForm({ ...form, photos: Array.from(e.target.files) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    if (!selectedLocation) {
      alert("Please select a location using the map.");
      setLoading(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("locationId", selectedLocation._id);
      formData.append("description", form.description);
      formData.append("type", "found");
      formData.append("userId", userId);
      form.photos.forEach((file) => formData.append("photos", file));

      await axios.post("/items", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessage("✅ Found item reported successfully!");
      setIsSuccess(true);
      setForm({ title: "", locationId: "", description: "", photos: [] });
      setSelectedLocation(null);
      navigate("/");
    } catch (error) {
      console.error("Error submitting form:", error);
      setMessage("❌ Error submitting form. Please try again.");
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-6 px-4 bg-gradient-to-br from-gray-900 via-gray-800 to-blue-900">
      <div className="max-w-xl w-full bg-white p-6 rounded-xl shadow-2xl transition-all duration-300 hover:shadow-3xl transform hover:-translate-y-1">
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-5 tracking-tight">
          Report Found Item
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

        <form onSubmit={handleSubmit} className="">
          {/* Item Title */}
          <div className="mb-6">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
              Item Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              placeholder="e.g., Apple Airpods, Blue Wallet"
              value={form.title}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 shadow-sm text-base"
              required
            />
          </div>

          {/* Location Selector */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Found Location
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                placeholder="Select location on map"
                value={selectedLocation ? selectedLocation.name : ""}
                className="flex-1 border border-gray-300 p-3 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 shadow-sm text-base bg-gray-50 cursor-not-allowed"
              />
              <button
                type="button"
                onClick={() => setShowMapModal(true)}
                className="bg-blue-700 text-white px-4 py-3 rounded-lg shadow hover:bg-blue-800 transition"
              >
                Select on Map
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              placeholder="Detailed description (Color, condition, time found, etc.)"
              value={form.description}
              onChange={handleChange}
              rows={4}
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 shadow-sm resize-y text-base"
              required
            />
          </div>

          {/* Photos */}
          <div className="mb-8">
            <label htmlFor="photos" className="block text-sm font-medium text-gray-700 mb-2">
              Upload Photos
            </label>
            <input
              type="file"
              id="photos"
              multiple
              onChange={handleFileChange}
              className="w-full text-base text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-base file:font-semibold file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200 transition duration-150"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-bold text-white transition-all duration-200 shadow-lg text-lg ${
              loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-700 hover:bg-blue-800 hover:shadow-xl"
            }`}
          >
            {loading ? "Submitting..." : "Submit Found Report"}
          </button>
        </form>
      </div>

      {/* Map Modal */}
      {showMapModal && (
        <MapModal
          googleMapsAPIKey={googleMapsAPIKey}
          onClose={() => setShowMapModal(false)}
          onSelectLocation={(location) => {
            setSelectedLocation(location);
            setForm({ ...form, locationId: location._id });
          }}
        />
      )}
    </div>
  );
}
