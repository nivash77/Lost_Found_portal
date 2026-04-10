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
        className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-2xl shadow-xl w-11/12 md:w-1/3 p-6 relative"
        >
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
          >
            <X size={22} />
          </button>

          <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
            Claim “{item.title}”
          </h2>
          <p className="text-gray-600 mb-4 text-center">
            Please provide a short description explaining how this item belongs to you.
          </p>

          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Describe your claim..."
            className="w-full border border-gray-300 rounded-lg p-3 h-28 resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />

          <div className="flex justify-end gap-3 mt-5">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="px-5 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
            >
              Submit Claim
            </button>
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
        console.log("Claim check response:", res.data);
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

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
      >
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 30, opacity: 0 }}
          className="bg-white rounded-2xl shadow-xl w-11/12 md:w-1/2 max-h-[90vh] overflow-y-auto p-6 relative"
        >
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
          >
            <X size={22} />
          </button>

          {/* Image */}
          {item.photos?.length > 0 && (
            <img
              src={item.photos[0]}
              alt={item.title}
              className="w-full h-64 object-cover rounded-lg mb-5"
            />
          )}

          <h2 className="text-2xl font-bold text-gray-800 mb-2">{item.title}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 text-sm text-gray-700">
            <div>
              <strong>Type:</strong> {item.type?.toUpperCase()}
            </div>
            <div>
              <strong>Status:</strong> {item.status}
            </div>
            <div>
              <strong>Location:</strong> {item.location?.name || "Unknown"}
            </div>
            <div>
              <strong>Date:</strong>{" "}
              {new Date(item.createdAt).toLocaleDateString()}
            </div>
          </div>

          <p className="text-gray-700 mb-5">{item.description}</p>

          <div className="flex justify-end">
            {item.type === "found" && (
              <>
                {item.status === "resolved" ? (
                  <p className="text-green-600 font-semibold">
                    This item has been resolved.
                  </p>
                ) : loadingClaimCheck ? (
                  <p className="text-gray-500 font-semibold">Checking claim status...</p>
                ) : alreadyClaimed ? (
                  <p className="text-yellow-600 font-semibold">
                    You have already claimed this item.
                  </p>
                ) : isReportedByCurrentUser ? (
                  <p className="text-blue-600 font-semibold">
                    You reported this found item.
                  </p>
                ) : (
                  <button
                    onClick={() => onClaim(item)}
                    disabled={!isClaimable}
                    className={`px-6 py-2 rounded-lg font-semibold transition ${
                      isClaimable
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : "bg-gray-300 text-gray-600 cursor-not-allowed"
                    }`}
                  >
                    Claim This Item
                  </button>
                )}
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};


// ---- Item Card ----
const ItemCard = ({ item, onViewDetails }) => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition">
    <div className="h-48 flex items-center justify-center overflow-hidden bg-gray-100">
      {item.photos?.length > 0 ? (
        <img
          src={item.photos[0]}
          alt={item.title}
          className="w-full h-full object-cover"
        />
      ) : (
        <span className="text-gray-400 font-medium">No Image</span>
      )}
    </div>

    <div className="p-5">
      <p className="text-xs font-semibold uppercase text-gray-500 mb-1">
        {item.type}
      </p>

      {/* Status badge */}
      {item.status === "resolved" && (
        <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded mb-2">
          Resolved
        </span>
      )}
      {item.status === "claimed" && (
        <span className="inline-block bg-yellow-100 text-yellow-700 text-xs font-semibold px-2 py-1 rounded mb-2">
          Claimed
        </span>
      )}

      <h3 className="text-xl font-bold text-gray-900 mb-1">{item.title}</h3>
      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
        {item.description}
      </p>

      <div className="space-y-1 text-sm text-gray-600 mb-5">
        <div className="flex items-center">
          <MapPin size={16} className="mr-2 text-gray-400" />
          <span>{item.location?.name || "Unknown"}</span>
        </div>
        <div className="flex items-center">
          <Calendar size={16} className="mr-2 text-gray-400" />
          <span>{new Date(item.createdAt).toDateString()}</span>
        </div>
      </div>

      <button
        onClick={() => onViewDetails(item)}
        className="text-blue-600 hover:text-blue-800 flex items-center text-sm font-semibold transition"
      >
        View Details <span className="ml-1 text-blue-600">→</span>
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

  const [selectedType, setSelectedType] = useState("All Status");
  const [selectedCategory] = useState("All Categories");
  const [selectedLocation, setSelectedLocation] = useState("All Locations");
  const [selectedStatus, setSelectedStatus] = useState("All Item Status");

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
    const matchesType =
      selectedType === "All Status" ||
      item.type?.toLowerCase() === selectedType.toLowerCase();
    const matchesLocation =
      selectedLocation === "All Locations" ||
      item.location?.name === selectedLocation ||
      item.location?.address === selectedLocation;
    const matchesItemStatus =
      selectedStatus === "All Item Status" ||
      item.status?.toLowerCase() === selectedStatus.toLowerCase();

    return matchesSearch && matchesType && matchesLocation && matchesItemStatus;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6 lg:p-8">
      {/* Search and Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search
            size={20}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-4 flex-wrap md:flex-nowrap">
          <FilterDropdown
            label="All Status"
            value={selectedType}
            options={["Lost", "Found"]}
            onChange={setSelectedType}
          />
          <FilterDropdown
            label="All Item Status"
            value={selectedStatus}
            options={["pending", "claimed", "resolved"]}
            onChange={setSelectedStatus}
          />
          <FilterDropdown
            label="All Locations"
            value={selectedLocation}
            options={locations.map(
              (loc) => loc.name || loc.address || "Unknown"
            )}
            onChange={setSelectedLocation}
          />
        </div>
      </div>

      {/* Item Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <ItemCard key={item._id} item={item} onViewDetails={setSelectedItem} />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500 p-8">
            No items found matching your search or filters.
          </p>
        )}
      </div>

      {/* Modals */}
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
  );
}

// --- Reusable Dropdown ---
const FilterDropdown = ({ label, value, options, onChange }) => (
  <div className="relative w-full md:w-auto min-w-[180px] max-w-[240px]">
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="appearance-none w-full bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-8 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150 truncate"
    >
      <option>{label}</option>
      {options.map((opt) => (
        <option
          key={opt}
          value={opt}
          className="truncate max-w-[220px] whitespace-normal break-words"
        >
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