// import { useState } from "react";
// import axios from "../api/axiosInstance";

// export default function ReportFound({ userId }) { // pass logged-in userId as prop
//   const [form, setForm] = useState({
//     title: "",
//     locationId: "",
//     description: "",
//     photos: [],
//   });

//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleFileChange = (e) => {
//     setForm({ ...form, photos: Array.from(e.target.files) });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const formData = new FormData();
//       formData.append("title", form.title);
//       formData.append("locationId", form.locationId);
//       formData.append("description", form.description);
//       formData.append("type", "found"); // always found for this form
//       formData.append("reportedBy", userId); // pass logged-in user ID
//       form.photos.forEach((file) => formData.append("photos", file));

//       await axios.post("/items", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       alert("✅ Found item reported successfully!");
//       setForm({ title: "", locationId: "", description: "", photos: [] });
//     } catch (error) {
//       console.error(error);
//       alert("❌ Error submitting form. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md mt-6">
//       <h2 className="text-2xl font-semibold mb-4 text-green-700">Report Found Item</h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <input
//           type="text"
//           name="title"
//           placeholder="Item Title"
//           value={form.title}
//           onChange={handleChange}
//           className="w-full border p-2 rounded"
//           required
//         />
//         <input
//           type="text"
//           name="locationId"
//           placeholder="Location ID"
//           value={form.locationId}
//           onChange={handleChange}
//           className="w-full border p-2 rounded"
//           required
//         />
//         <textarea
//           name="description"
//           placeholder="Description"
//           value={form.description}
//           onChange={handleChange}
//           className="w-full border p-2 rounded"
//           required
//         />
//         <input
//           type="file"
//           multiple
//           onChange={handleFileChange}
//           className="w-full border p-2 rounded bg-gray-50"
//         />
//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800 transition-all"
//         >
//           {loading ? "Submitting..." : "Submit"}
//         </button>
//       </form>
//     </div>
//   );
// }



import { useState } from "react";
import axios from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";
export default function ReportFound({ userId }) { // pass logged-in userId as prop
  const [form, setForm] = useState({
    title: "",
    locationId: "",
    description: "",
    photos: [],
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null); // For custom feedback message
  const [isSuccess, setIsSuccess] = useState(false); // To style message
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
    setMessage(null); // Clear previous message

    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("locationId", form.locationId);
      formData.append("description", form.description);
      formData.append("type", "found"); // always found for this form
      formData.append("userId", userId); 
      form.photos.forEach((file) => formData.append("photos", file));

      // Simulate API call (replace with actual axios call when ready)
      console.log("Submitting found item report...");
      await new Promise(resolve => setTimeout(resolve, 1500)); 
      
      // Real API call:
      // await axios.post("/items", formData, {
      //   headers: { "Content-Type": "multipart/form-data" },
      // });
       await axios.post("/items", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessage("✅ Found item reported successfully! (Mock Submission)");
      setIsSuccess(true);
      setForm({ title: "", locationId: "", description: "", photos: [] });
      navigate("/");
    } catch (error) {
      console.error("Error submitting form:", error);
      setMessage("❌ Error submitting form. Please try again. (Mock Failure)");
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    // Full page container with blue gradient, matching ReportLost.jsx
    <div className="min-h-screen flex items-center justify-center py-6 px-4
                     bg-gradient-to-br from-gray-900 via-gray-800 to-blue-900">
      
      {/* Form card with enhanced styling */}
      <div className="max-w-xl w-full bg-white p-6 rounded-xl shadow-2xl transition-all duration-300 hover:shadow-3xl transform hover:-translate-y-1">
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-5 tracking-tight">Report Found Item</h2> {/* Heading color matching ReportLost */}
        
        {/* Custom Message Box (copied from ReportLost) */}
        {message && (
          <div className={`p-3 mb-6 rounded-lg text-center font-semibold text-sm ${ // Adjusted margin to mb-6
            isSuccess ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className=""> 
          
          {/* Item Title Field (Using mb-6 for extra spacing) */}
          <div className="mb-6"> 
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">Item Title</label> {/* Increased label size and margin to mb-2 */}
            <input
              type="text"
              id="title"
              name="title"
              placeholder="e.g., Apple Airpods, Blue Wallet"
              value={form.title}
              onChange={handleChange}
              // Blue focus ring
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 shadow-sm text-base" // Increased padding and text size
              required
            />
          </div>

          {/* Location ID Field (Using mb-6 for extra spacing) */}
          <div className="mb-6"> 
            <label htmlFor="locationId" className="block text-sm font-medium text-gray-700 mb-2">Found Location</label> {/* Increased label size and margin to mb-2 */}
            <input
              type="text"
              id="locationId"
              name="locationId"
              placeholder="Where it was found (e.g., Cafeteria, Table 5)"
              value={form.locationId}
              onChange={handleChange}
              // Blue focus ring
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 shadow-sm text-base" // Increased padding and text size
              required
            />
          </div>

          {/* Description Field (Using mb-6 for extra spacing) */}
          <div className="mb-6"> 
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">Description</label> {/* Increased label size and margin to mb-2 */}
            <textarea
              id="description"
              name="description"
              placeholder="Detailed description (Color, condition, specific content inside, time found, etc.)"
              value={form.description}
              onChange={handleChange}
              rows={4} // Increased rows for better visual balance
              // Blue focus ring
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 shadow-sm resize-y text-base" // Increased padding and text size
              required
            />
          </div>

          {/* Photos Field (Using mb-8 for maximum separation before the button) */}
          <div className="mb-8"> 
            <label htmlFor="photos" className="block text-sm font-medium text-gray-700 mb-2">Upload Photos</label> {/* Increased label size and margin to mb-2 */}
            <input
              type="file"
              id="photos"
              multiple
              onChange={handleFileChange}
              // Blue file button style
              className="w-full text-base text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-base file:font-semibold file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200 transition duration-150" // Increased button padding and text size
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            // Blue button style
            className={`w-full py-3 rounded-lg font-bold text-white transition-all duration-200 shadow-lg text-lg ${ // Increased button padding and text size
              loading 
                ? 'bg-blue-400 cursor-not-allowed' 
                : 'bg-blue-700 hover:bg-blue-800 hover:shadow-xl' // Blue button accent
            }`}
          >
            {loading ? "Submitting..." : "Submit Found Report"}
          </button>
        </form>
      </div>
    </div>
  );
}
