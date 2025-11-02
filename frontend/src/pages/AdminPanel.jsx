// import { useEffect, useState } from "react";
// import axios from "../api/axiosInstance";

// export default function AdminPanel() {
//   const [items, setItems] = useState([]);

//   useEffect(() => {
//     axios.get("/items").then((res) => setItems(res.data));
//   }, []);

//   return (
//     <div className="p-6">
//       <h2 className="text-3xl font-bold mb-6 text-blue-700">Admin Panel</h2>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {items.map((item) => (
//           <div key={item._id} className="bg-white p-4 rounded-xl shadow">
//             <h3 className="font-semibold text-lg">{item.name}</h3>
//             <p>{item.location}</p>
//             <p className="text-sm text-gray-500">{item.description}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }



// frontend/src/pages/AdminPanel.jsx

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axiosInstance";
import { Users, LayoutList, CheckCircle, Clock } from "lucide-react";

// Helper Component for Statistic Cards
const StatCard = ({ title, value, icon: Icon, colorClass, borderClass }) => (
    <div className={`bg-white p-6 rounded-lg shadow-md border-l-4 ${borderClass}`}>
        <div className="flex justify-between items-center">
            <p className="text-lg font-medium text-gray-500">{title}</p>
            {Icon && <Icon className={colorClass} size={24} />}
        </div>
        <div className="mt-1">
            <p className="text-4xl font-bold text-gray-800">{value}</p>
        </div>
    </div>
);

export default function AdminPanel() {
  const [loading, setLoading] = useState(false);
  
  // Mock data for dashboard consistency
  const dashboardStats = [
    { title: "Total Items", value: "247", icon: LayoutList, colorClass: "text-blue-600", borderClass: "border-blue-600" },
    { title: "Active Claims", value: "18", icon: Clock, colorClass: "text-yellow-500", borderClass: "border-yellow-500" },
    { title: "Resolved", value: "156", icon: CheckCircle, colorClass: "text-green-600", borderClass: "border-green-600" },
    { title: "Total Users", value: "1,834", icon: Users, colorClass: "text-gray-500", borderClass: "border-gray-500" },
  ];
  
  const pendingClaims = [
    { id: 1, item: 'iPhone 14 Pro', claimedBy: 'john_doe', status: 'pending', submitted: '1/15/2024' },
    { id: 2, item: 'Wallet (Brown)', claimedBy: 'jane_smith', status: 'pending', submitted: '1/16/2024' },
  ];
  
  const handleApprove = (id) => console.log(`Approved claim: ${id}`);
  const handleReject = (id) => console.log(`Rejected claim: ${id}`);

  if (loading) return <div className="p-6 text-center">Loading Admin Data...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6 lg:p-10">
      
      {/* Header and Report Item Button */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Admin Dashboard</h2>
        <Link to="/report-lost">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-semibold transition duration-150">
            Report Item
          </button>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-8">
        <button 
          className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-100 transition"
        >
          Browse Items
        </button>
        <button 
          className="px-4 py-2 text-white bg-blue-600 border border-blue-600 rounded-md shadow-sm"
        >
          Admin Dashboard
        </button>
      </div>

      {/* Statistics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Pending Claims Section (Table) */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">Pending Claims</h3>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Claimed By</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submitted</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {pendingClaims.map((claim) => (
                <tr key={claim.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{claim.item}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{claim.claimedBy}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                      {claim.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{claim.submitted}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => handleApprove(claim.id)}
                      className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-sm font-medium mr-2 transition"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(claim.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md text-sm font-medium transition"
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}