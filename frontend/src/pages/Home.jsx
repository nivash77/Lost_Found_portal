import React, { useState, useEffect } from "react";
import axios from "../api/axiosInstance";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, Calendar, ChevronDown, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

// ---- Claim Modal ----
const ClaimModal = ({ item, onClose, onSubmit }) => {
  const [reason, setReason] = useState("");

  if (!item) return null;

  const handleSubmit = () => {
    if (!reason.trim()) return alert("Please enter a description for your claim.");
    onSubmit(item._id, reason);
    setReason("");
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm px-4"
      >
        <motion.div
          initial={{ y: 24, opacity: 0, scale: 0.96 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 24, opacity: 0, scale: 0.96 }}
          className="w-full max-w-xl rounded-[28px] bg-white p-7 shadow-2xl border border-slate-200"
        >
          <button
            onClick={onClose}
            className="absolute right-6 top-6 text-slate-500 hover:text-slate-800"
          >
            <X size={24} />
          </button>

          <div className="space-y-4">
            <div className="rounded-3xl bg-slate-50 p-5 border border-slate-200">
              <p className="text-sm uppercase tracking-[0.24em] text-sky-500">New claim request</p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-900">Claim “{item.title}”</h2>
              <p className="mt-2 text-slate-600">
                Tell us why this item belongs to you. The description helps the reporter validate your claim.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Claim description</label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Describe your claim..."
                className="w-full min-h-[150px] rounded-3xl border border-slate-200 bg-slate-50 p-4 text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100 resize-none"
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={onClose}
                className="rounded-3xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="rounded-3xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
              >
                Submit Claim
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// ---- Item Details Modal ----
const ItemModal = ({ item, onClose, onClaim, userId }) => {
  const [alreadyClaimed, setAlreadyClaimed] = useState(false);
  const [loadingClaimCheck, setLoadingClaimCheck] = useState(true);

  useEffect(() => {
    const checkUserClaim = async () => {
      if (!item || !userId) return;
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`/claims/check/${item._id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAlreadyClaimed(res.data.alreadyClaimed);
      } catch (err) {
        console.error("Error checking claim status:", err);
      } finally {
        setLoadingClaimCheck(false);
      }
    };

    checkUserClaim();
  }, [item, userId]);

  if (!item) return null;

  const reporterId = item?.reportedBy?._id || item?.reportedBy;
  const isReportedByCurrentUser = String(reporterId) === String(userId);

  const isClaimable =
    item.type === "found" &&
    item.status !== "resolved" &&
    !alreadyClaimed &&
    !isReportedByCurrentUser;

  const renderClaimAction = () => {
    if (item.type !== "found") {
      return <p className="text-slate-600">This item cannot be claimed at the moment.</p>;
    }
    if (loadingClaimCheck) {
      return <p className="text-slate-500">Checking claim status...</p>;
    }
    if (item.status === "resolved") {
      return <p className="text-emerald-700 font-semibold">This item has been resolved.</p>;
    }
    if (alreadyClaimed) {
      return <p className="text-amber-700 font-semibold">You have already claimed this item.</p>;
    }
    if (isReportedByCurrentUser) {
      return <p className="text-sky-700 font-semibold">You reported this found item.</p>;
    }

    return (
      <button
        onClick={() => onClaim(item)}
        disabled={!isClaimable}
        className={`w-full rounded-3xl px-6 py-4 text-sm font-semibold text-white transition ${
          isClaimable
            ? "bg-sky-600 hover:bg-sky-700"
            : "cursor-not-allowed bg-slate-300 text-slate-600"
        }`}
      >
        Claim This Item
      </button>
    );
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm px-4"
      >
        <motion.div
          initial={{ y: 24, opacity: 0, scale: 0.96 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 24, opacity: 0, scale: 0.96 }}
          className="w-full max-w-4xl overflow-hidden rounded-[32px] bg-white shadow-2xl border border-slate-200"
        >
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="relative">
              {item.photos?.length > 0 ? (
                <img
                  src={item.photos[0]}
                  alt={item.title}
                  className="h-full w-full min-h-[320px] object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[320px] items-center justify-center bg-slate-100 text-slate-500">No image available</div>
              )}

              <button
                onClick={onClose}
                className="absolute right-4 top-4 rounded-full border border-white/50 bg-white/90 p-2 text-slate-700 shadow-sm transition hover:bg-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-8">
              <div className="flex flex-wrap gap-3 mb-5">
                <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
                  {item.type?.toUpperCase()}
                </span>
                <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  {item.status?.charAt(0).toUpperCase() + item.status?.slice(1)}
                </span>
              </div>

              <h2 className="text-3xl font-semibold text-slate-900 mb-4">{item.title}</h2>
              <div className="grid gap-4 text-sm text-slate-600 sm:grid-cols-2 mb-6">
                <div className="rounded-3xl bg-slate-50 p-4 border border-slate-200">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Location</p>
                  <p className="mt-2 font-semibold text-slate-900">{item.location?.name || "Unknown"}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4 border border-slate-200">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Date reported</p>
                  <p className="mt-2 font-semibold text-slate-900">{new Date(item.createdAt).toLocaleDateString()}</p>
                </div>
              </div>

              <p className="text-slate-700 leading-7 mb-8">{item.description}</p>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                {renderClaimAction()}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};


// ---- Item Card ----
const ItemCard = ({ item, onViewDetails }) => (
  <div className="group relative overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
    <div className="relative h-56 overflow-hidden bg-slate-100">
      {item.photos?.length > 0 ? (
        <img
          src={item.photos[0]}
          alt={item.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-slate-400 font-medium">No Image</div>
      )}

      <div className="absolute left-4 top-4 flex flex-col gap-2">
        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${item.type === "lost" ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"}`}>
          {item.type?.toUpperCase()}
        </span>
        {(item.status === "resolved" || item.status === "claimed") && (
          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${item.status === "resolved" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>
            {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
          </span>
        )}
      </div>
    </div>

    <div className="p-6">
      <h3 className="text-xl font-semibold text-slate-900 mb-2">{item.title}</h3>
      <p className="text-sm leading-6 text-slate-600 line-clamp-3 mb-5">{item.description}</p>

      <div className="grid gap-3 text-sm text-slate-600 sm:grid-cols-2 mb-6">
        <div className="inline-flex items-center gap-2">
          <MapPin size={16} className="text-slate-400" />
          <span>{item.location?.name || "Unknown"}</span>
        </div>
        <div className="inline-flex items-center gap-2">
          <Calendar size={16} className="text-slate-400" />
          <span>{new Date(item.createdAt).toDateString()}</span>
        </div>
      </div>

      <button
        onClick={() => onViewDetails(item)}
        className="inline-flex items-center justify-center rounded-2xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
      >
        View Details
        <span className="ml-2 text-white/80">→</span>
      </button>
    </div>
  </div>
);

// ---- Main Home Page ----
export default function Home() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [locations, setLocations] = useState([]);
  const [userId, setUserId] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);
  const [claimItem, setClaimItem] = useState(null);

  const [selectedFilter, setSelectedFilter] = useState("All Items");
  const [selectedLocation, setSelectedLocation] = useState("");
  const filterOptions = ["All Items", "Lost", "Found", "Claimed"];
  const locationOptions = Array.from(
    new Set(locations.map((loc) => loc.name || loc.address || "Unknown"))
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const [itemsRes, locationsRes, userRes] = await Promise.all([
          axios.get("/items", { headers: { Authorization: `Bearer ${token}` } }),
          axios.get("/locations", { headers: { Authorization: `Bearer ${token}` } }),
          axios.get("/users/me", { headers: { Authorization: `Bearer ${token}` } }),
        ]);
        setItems(itemsRes.data);
        setLocations(locationsRes.data);
        setUserId(userRes.data._id);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };
    fetchData();
  }, []);

  const handleClaimSubmit = async (itemId, description) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "/claims",
        { itemId, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(res.data.message || "Claim submitted successfully!");
      setClaimItem(null);
      setSelectedItem(null);
    } catch (err) {
      if (err.response?.status === 409) {
        alert("You have already submitted a claim for this item.");
      } else {
        alert(err.response?.data?.msg || "Failed to claim item");
      }
    }
  };

  // Filter logic
  const filteredItems = items.filter((item) => {
    const matchesSearch = item.title?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      selectedFilter === "All Items" ||
      (selectedFilter === "Lost" && item.type?.toLowerCase() === "lost") ||
      (selectedFilter === "Found" && item.type?.toLowerCase() === "found") ||
      (selectedFilter === "Claimed" && item.status?.toLowerCase() === "claimed");
    const matchesLocation =
      selectedLocation === "" ||
      item.location?.name === selectedLocation ||
      item.location?.address === selectedLocation;

    return matchesSearch && matchesFilter && matchesLocation;
  });

  return (
    <div className="min-h-screen bg-slate-50 p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <section className="rounded-[32px] bg-white border border-slate-200 shadow-sm p-6 md:p-8">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Lost & Found</p>
              <div>
                <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900">Search, filter, and claim items quickly.</h1>
                <p className="mt-3 max-w-2xl text-slate-600">Explore reported lost and found items, then claim the ones you recognize with confidence.</p>
              </div>
            </div>

            <div className="w-full max-w-2xl">
              <div className="relative">
                <Search size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search items..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-full border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 text-slate-900 shadow-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-3">
              {filterOptions.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                    selectedFilter === filter
                      ? "bg-slate-900 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="w-full sm:w-auto">
              <FilterDropdown
                label="All Locations"
                value={selectedLocation}
                options={locationOptions}
                onChange={setSelectedLocation}
              />
            </div>
          </div>
        </section>

        <section>
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <ItemCard key={item._id} item={item} onViewDetails={setSelectedItem} />
              ))
            ) : (
              <div className="col-span-full rounded-[32px] border border-dashed border-slate-300 bg-white/80 p-12 text-center shadow-sm">
                <p className="text-xl font-semibold text-slate-900">No items match your current filters.</p>
                <p className="mt-3 text-slate-500">Try a broader search term or select a different location/status.</p>
              </div>
            )}
          </div>
        </section>

        <ItemModal
          item={selectedItem}
          userId={userId}
          onClose={() => setSelectedItem(null)}
          onClaim={(item) => setClaimItem(item)}
        />

        <ClaimModal
          item={claimItem}
          onClose={() => setClaimItem(null)}
          onSubmit={handleClaimSubmit}
        />
      </div>
    </div>
  );
}

// --- Reusable Dropdown ---
const FilterDropdown = ({ label, value, options, onChange }) => (
  <div className="relative w-full md:w-auto min-w-[200px] max-w-[280px]">
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="appearance-none w-full bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-10 rounded-2xl shadow-sm hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-500 transition duration-150 text-sm"
    >
      <option value="" disabled hidden>
        {label}
      </option>
      {options.map((opt) => (
        <option key={opt} value={opt} title={opt}>
          {opt}
        </option>
      ))}
    </select>
    <ChevronDown
      size={18}
      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none"
    />
  </div>
);










// // import { Link } from "react-router-dom";

// // export default function Home() {
// //   return (
// //     <div className="text-center mt-10">
// //       <h1 className="text-4xl font-bold mb-4 text-blue-700">
// //         Welcome to the Lost & Found Portal
// //       </h1>
// //       <p className="text-gray-600 mb-8">
// //         Report, claim, or search for lost and found items easily.
// //       </p>
// //       <div className="flex justify-center gap-6">
// //         <Link
// //           to="/report-lost"
// //           className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
// //         >
// //           Report Lost
// //         </Link>
// //         <Link
// //           to="/report-found"
// //           className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
// //         >
// //           Report Found
// //         </Link>
// //         <Link
// //           to="/found-items"
// //           className="bg-purple-700 text-white px-6 py-3 rounded-lg hover:bg-purple-800"
// //         >
// //           View Found Items
// //         </Link>
// //       </div>
// //     </div>
// //   );
// // }



// // frontend/src/pages/Home.jsx (Modified for Landing Page Actions)

// import React from 'react';
// import { Link } from 'react-router-dom';
// import { Search, Frown, Smile } from 'lucide-react';

// export default function Home() {
//   return (
//     // Use the light background and center the content
//     <div className="min-h-[calc(100vh-60px)] bg-gray-50 flex flex-col items-center justify-center p-8">
      
//       {/* Welcome Section */}
//       <div className="text-center mb-12">
//         {/* Large, attractive title */}
//         <h1 className="text-5xl font-extrabold text-blue-800 mb-4 tracking-tight">
//           Welcome to the Lost & Found Portal
//         </h1>
//         {/* Descriptive subtitle */}
//         <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
//           Help reunite lost items with their owners. Report, claim, or search for items easily.
//         </p>
//       </div>

//       {/* Action Buttons Section */}
//       <div className="flex flex-col sm:flex-row gap-6 max-w-4xl w-full justify-center">

//         {/* 1. Report Lost Button */}
//         <Link to="/report-lost" className="flex-1">
//           <button className="w-full bg-red-600 hover:bg-red-700 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 transform hover:scale-[1.02] flex flex-col items-center">
//             <Frown size={32} className="mb-2" />
//             <span className="text-lg font-bold">Report Lost Item</span>
//             <span className="text-sm font-light mt-1 opacity-90">Start the search for your item</span>
//           </button>
//         </Link>
        
//         {/* 2. Report Found Button */}
//         <Link to="/report-found" className="flex-1">
//           <button className="w-full bg-green-600 hover:bg-green-700 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 transform hover:scale-[1.02] flex flex-col items-center">
//             <Smile size={32} className="mb-2" />
//             <span className="text-lg font-bold">Report Found Item</span>
//             <span className="text-sm font-light mt-1 opacity-90">Help someone find their property</span>
//           </button>
//         </Link>

//         {/* 3. View/Search Items Button (This links to the browsing page) */}
//         <Link to="/browse-items" className="flex-1"> {/* Assuming you have a route for browsing */}
//           <button className="w-full bg-blue-600 hover:bg-blue-700 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 transform hover:scale-[1.02] flex flex-col items-center">
//             <Search size={32} className="mb-2" />
//             <span className="text-lg font-bold">Search All Items</span>
//             <span className="text-sm font-light mt-1 opacity-90">View current lost and found listings</span>
//           </button>
//         </Link>
        
//       </div>
      
//       {/* Optional: Add a brief descriptive sentence about the portal */}
//       <p className="mt-12 text-sm text-gray-500">
//         Note: The 'View Found Items' functionality is now included in the general 'Search All Items' view.
//       </p>

//     </div>
//   );
// }


// frontend/src/pages/Home.jsx (Item Browsing/Searching Page)

// import React, { useState, useEffect } from 'react';
// import axios from '../api/axiosInstance'; // Use this for actual data fetching
// import { Search, MapPin, Calendar, ChevronDown } from 'lucide-react';

// // --- FINAL CORRECTED IMAGE IMPORTS ---
// // Uses the file path and name confirmed in your project structure: idcard.jpg
// import iPhoneImage from '../assets/img/iphone.jpg'; 
// import WalletImage from '../assets/img/wallet.jpg';
// import IDCardImage from '../assets/img/idcard.jpg'; 
// // -------------------------------------------------------------

// // --- MOCK DATA ---
// const mockItems = [
//     { 
//         id: 1, 
//         name: 'iPhone 14 Pro', 
//         category: 'electronics', 
//         location: 'Main Library, 2nd Floor', 
//         date: 'Jan 15, 2024',
//         status: 'Lost',
//         description: 'Black iPhone 14 Pro with cracked screen protector',
//         imageUrl: iPhoneImage
//     },
//     { 
//         id: 2, 
//         name: 'Student ID Card', 
//         category: 'documents', 
//         location: 'Student Center', 
//         date: 'Jan 14, 2024',
//         status: 'Found',
//         description: 'Blue student ID card with photo',
//         imageUrl: IDCardImage // Correctly pointing to idcard.jpg
//     },
//     { 
//         id: 3, 
//         name: 'Leather Wallet', 
//         category: 'accessories', 
//         location: 'Cafeteria', 
//         date: 'Jan 13, 2024',
//         status: 'Found',
//         description: 'Brown leather wallet with cards inside',
//         imageUrl: WalletImage
//     }
// ];
// // -------------------------------------------------------------

// // Helper component for the item card
// const ItemCard = ({ item }) => {
//     // If no image URL is provided, use a gray background placeholder.
//     const imagePlaceholderColor = item.imageUrl ? '' : 'bg-gray-100';

//     return (
//         <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
//             {/* Image Section */}
//             <div className={`h-48 flex items-center justify-center overflow-hidden ${imagePlaceholderColor}`}>
//                 {item.imageUrl ? (
//                     <img 
//                         src={item.imageUrl} 
//                         alt={item.name} 
//                         className="w-full h-full object-cover" 
//                     />
//                 ) : (
//                     <span className="text-gray-400 font-medium">No Image</span>
//                 )}
//             </div>

//             {/* Content Section */}
//             <div className="p-5">
//                 {/* Category label */}
//                 <p className="text-xs font-semibold uppercase text-gray-500 mb-1">{item.category}</p>
                
//                 {/* Item Name */}
//                 <h3 className="text-xl font-bold text-gray-900 mb-1">{item.name}</h3>
                
//                 {/* Description */}
//                 <p className="text-sm text-gray-600 mb-4">{item.description}</p>
                
//                 {/* Location and Date Details */}
//                 <div className="space-y-1 text-sm text-gray-600 mb-5">
//                     <div className="flex items-center">
//                         <MapPin size={16} className="mr-2 text-gray-400" />
//                         <span>{item.location}</span>
//                     </div>
//                     <div className="flex items-center">
//                         <Calendar size={16} className="mr-2 text-gray-400" />
//                         <span>{item.date}</span>
//                     </div>
//                 </div>

//                 {/* View Details Button */}
//                 <button 
//                     className="text-blue-600 hover:text-blue-800 flex items-center text-sm font-semibold transition"
//                 >
//                     View Details
//                     <span className="ml-1 text-blue-600">→</span>
//                 </button>
//             </div>
//         </div>
//     );
// };


// export default function Home() {
//     const [items, setItems] = useState(mockItems); 
//     const [searchTerm, setSearchTerm] = useState('');

//     const [selectedStatus, setSelectedStatus] = useState('All Status');
//     const [selectedCategory, setSelectedCategory] = useState('All Categories');
//     const [selectedLocation, setSelectedLocation] = useState('All Locations');

//     // NOTE: Add your useEffect hook here to fetch real data from the backend:
//     /*
//     useEffect(() => {
//         axios.get('/api/items/browse')
//             .then(res => setItems(res.data))
//             .catch(err => console.error("Error fetching items:", err));
//     }, []);
//     */

//     return (
//         <div className="min-h-screen bg-gray-50 p-6 lg:p-8">
            
//             {/* 1. Search and Filter Bar */}
//             <div className="flex flex-col md:flex-row gap-4 mb-8">
                
//                 {/* Search Input */}
//                 <div className="relative flex-1">
//                     <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                     <input
//                         type="text"
//                         placeholder="Search items..."
//                         value={searchTerm}
//                         onChange={(e) => setSearchTerm(e.target.value)}
//                         className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
//                     />
//                 </div>

//                 {/* Dropdowns (Filters) */}
//                 <div className="flex gap-4 flex-wrap md:flex-nowrap">
//                     {
//                         [
//                             { value: selectedStatus, setValue: setSelectedStatus, label: 'All Status', options: ['Lost', 'Found'] },
//                             { value: selectedCategory, setValue: setSelectedCategory, label: 'All Categories', options: ['Electronics', 'Documents', 'Accessories'] },
//                             { value: selectedLocation, setValue: setSelectedLocation, label: 'All Locations', options: ['Library', 'Cafeteria', 'Student Center'] },
//                         ].map((filter) => (
//                             <div key={filter.label} className="relative w-full md:w-auto min-w-[160px]">
//                                 <select 
//                                     value={filter.value}
//                                     onChange={(e) => filter.setValue(e.target.value)}
//                                     className="appearance-none w-full bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-8 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150"
//                                 >
//                                     <option>{filter.label}</option>
//                                     {filter.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
//                                 </select>
//                                 <ChevronDown size={18} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" />
//                             </div>
//                         ))
//                     }
//                 </div>
//             </div>

//             {/* 2. Item Grid */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
//                 {items.length > 0 ? (
//                     items.map(item => (
//                         <ItemCard key={item.id} item={item} />
//                     ))
//                 ) : (
//                     <p className="col-span-full text-center text-gray-500 p-8">No items found matching your search or filters.</p>
//                 )}
//             </div>
            
//         </div>
//     );
// }