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

import React, { useState, useEffect } from 'react';
import axios from '../api/axiosInstance'; // Use this for actual data fetching
import { Search, MapPin, Calendar, ChevronDown } from 'lucide-react';

// --- FINAL CORRECTED IMAGE IMPORTS ---
// Uses the file path and name confirmed in your project structure: idcard.jpg
import iPhoneImage from '../assets/img/iphone.jpg'; 
import WalletImage from '../assets/img/wallet.jpg';
import IDCardImage from '../assets/img/idcard.jpg'; 
// -------------------------------------------------------------

// --- MOCK DATA ---
const mockItems = [
    { 
        id: 1, 
        name: 'iPhone 14 Pro', 
        category: 'electronics', 
        location: 'Main Library, 2nd Floor', 
        date: 'Jan 15, 2024',
        status: 'Lost',
        description: 'Black iPhone 14 Pro with cracked screen protector',
        imageUrl: iPhoneImage
    },
    { 
        id: 2, 
        name: 'Student ID Card', 
        category: 'documents', 
        location: 'Student Center', 
        date: 'Jan 14, 2024',
        status: 'Found',
        description: 'Blue student ID card with photo',
        imageUrl: IDCardImage // Correctly pointing to idcard.jpg
    },
    { 
        id: 3, 
        name: 'Leather Wallet', 
        category: 'accessories', 
        location: 'Cafeteria', 
        date: 'Jan 13, 2024',
        status: 'Found',
        description: 'Brown leather wallet with cards inside',
        imageUrl: WalletImage
    }
];
// -------------------------------------------------------------

// Helper component for the item card
const ItemCard = ({ item }) => {
    // If no image URL is provided, use a gray background placeholder.
    const imagePlaceholderColor = item.imageUrl ? '' : 'bg-gray-100';

    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
            {/* Image Section */}
            <div className={`h-48 flex items-center justify-center overflow-hidden ${imagePlaceholderColor}`}>
                {item.imageUrl ? (
                    <img 
                        src={item.imageUrl} 
                        alt={item.name} 
                        className="w-full h-full object-cover" 
                    />
                ) : (
                    <span className="text-gray-400 font-medium">No Image</span>
                )}
            </div>

            {/* Content Section */}
            <div className="p-5">
                {/* Category label */}
                <p className="text-xs font-semibold uppercase text-gray-500 mb-1">{item.category}</p>
                
                {/* Item Name */}
                <h3 className="text-xl font-bold text-gray-900 mb-1">{item.name}</h3>
                
                {/* Description */}
                <p className="text-sm text-gray-600 mb-4">{item.description}</p>
                
                {/* Location and Date Details */}
                <div className="space-y-1 text-sm text-gray-600 mb-5">
                    <div className="flex items-center">
                        <MapPin size={16} className="mr-2 text-gray-400" />
                        <span>{item.location}</span>
                    </div>
                    <div className="flex items-center">
                        <Calendar size={16} className="mr-2 text-gray-400" />
                        <span>{item.date}</span>
                    </div>
                </div>

                {/* View Details Button */}
                <button 
                    className="text-blue-600 hover:text-blue-800 flex items-center text-sm font-semibold transition"
                >
                    View Details
                    <span className="ml-1 text-blue-600">→</span>
                </button>
            </div>
        </div>
    );
};


export default function Home() {
    const [items, setItems] = useState(mockItems); 
    const [searchTerm, setSearchTerm] = useState('');

    const [selectedStatus, setSelectedStatus] = useState('All Status');
    const [selectedCategory, setSelectedCategory] = useState('All Categories');
    const [selectedLocation, setSelectedLocation] = useState('All Locations');

    // NOTE: Add your useEffect hook here to fetch real data from the backend:
    /*
    useEffect(() => {
        axios.get('/api/items/browse')
            .then(res => setItems(res.data))
            .catch(err => console.error("Error fetching items:", err));
    }, []);
    */

    return (
        <div className="min-h-screen bg-gray-50 p-6 lg:p-8">
            
            {/* 1. Search and Filter Bar */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
                
                {/* Search Input */}
                <div className="relative flex-1">
                    <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search items..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                    />
                </div>

                {/* Dropdowns (Filters) */}
                <div className="flex gap-4 flex-wrap md:flex-nowrap">
                    {
                        [
                            { value: selectedStatus, setValue: setSelectedStatus, label: 'All Status', options: ['Lost', 'Found'] },
                            { value: selectedCategory, setValue: setSelectedCategory, label: 'All Categories', options: ['Electronics', 'Documents', 'Accessories'] },
                            { value: selectedLocation, setValue: setSelectedLocation, label: 'All Locations', options: ['Library', 'Cafeteria', 'Student Center'] },
                        ].map((filter) => (
                            <div key={filter.label} className="relative w-full md:w-auto min-w-[160px]">
                                <select 
                                    value={filter.value}
                                    onChange={(e) => filter.setValue(e.target.value)}
                                    className="appearance-none w-full bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-8 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                                >
                                    <option>{filter.label}</option>
                                    {filter.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                </select>
                                <ChevronDown size={18} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" />
                            </div>
                        ))
                    }
                </div>
            </div>

            {/* 2. Item Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
                {items.length > 0 ? (
                    items.map(item => (
                        <ItemCard key={item.id} item={item} />
                    ))
                ) : (
                    <p className="col-span-full text-center text-gray-500 p-8">No items found matching your search or filters.</p>
                )}
            </div>
            
        </div>
    );
}