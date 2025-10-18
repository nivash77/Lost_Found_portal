// import { Link, useNavigate } from "react-router-dom";
// import { Bell, LogOut } from "lucide-react";
// import { useAuth } from "../context/AuthContext";

// export default function Navbar() {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   return (
//     <nav className="bg-blue-700 text-white shadow-md">
//       <div className="container mx-auto flex justify-between items-center p-4">
//         <Link to="/" className="text-2xl font-semibold">
//           Lost & Found Portal
//         </Link>

//         <div className="flex items-center gap-6">
//           {user ? (
//             <>
//               <Link to="/report-lost" className="hover:text-yellow-200">
//                 Report Lost
//               </Link>
//               <Link to="/report-found" className="hover:text-yellow-200">
//                 Report Found
//               </Link>
//               <Link to="/claims" className="hover:text-yellow-200">
//                 Claims
//               </Link>
//               {user.role === "admin" && (
//                 <Link to="/admin" className="hover:text-yellow-200">
//                   Admin
//                 </Link>
//               )}
//               <Bell className="cursor-pointer hover:text-yellow-200" />
//               <div className="flex items-center gap-3">
//                 <span className="text-sm font-medium">{user.name}</span>
//                 <button
//                   onClick={handleLogout}
//                   className="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm transition"
//                 >
//                   <LogOut size={16} /> Logout
//                 </button>
//               </div>
//             </>
//           ) : (
//             <>
//               <Link to="/login" className="hover:text-yellow-200">
//                 Login
//               </Link>
//               <Link to="/signup" className="hover:text-yellow-200">
//                 Signup
//               </Link>
//             </>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }



// frontend/src/components/Navbar.jsx (Modified for Modern UI with ALL Original Links)

// frontend/src/components/Navbar.jsx

import { Link, useNavigate, useLocation } from "react-router-dom";
import { Bell, LogOut, User, Search } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  // NOTE: Assuming your AuthContext provides 'user' and 'logout'
  const { user, logout } = useAuth(); 
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Helper to determine active link styling
  const isActive = (path) => location.pathname.startsWith(path);
  
  const PrimaryLinks = [
    { to: "/", label: "Home" },
    { to: "/report-lost", label: "Report Lost" },
    { to: "/report-found", label: "Report Found" },
    { to: "/claims", label: "Claims" },
  ];

  return (
    // Clean, White Background, subtle shadow
    <nav className="bg-white text-gray-800 shadow-sm border-b border-gray-200">
      <div className="container mx-auto flex justify-between items-center px-6 py-3">
        
        {/* Left: Logo/Title */}
        <Link to="/" className="text-xl font-bold text-gray-800">
          Lost & Found Portal
        </Link>

        {/* Center/Right: Navigation Links & Actions */}
        <div className="flex items-center gap-6">
          {user ? (
            <>
              {/* Primary Navigation Links */}
              <div className="flex items-center gap-6 font-medium">
                {PrimaryLinks.map((link) => (
                  <Link 
                    key={link.to}
                    to={link.to} 
                    className={`
                      hover:text-blue-600 transition duration-150 text-sm
                      ${isActive(link.to) 
                        ? 'text-blue-600 border-b-2 border-blue-600 pb-1' // Active style
                        : 'text-gray-600' // Inactive style
                      }
                    `}
                  >
                    {link.label}
                  </Link>
                ))}
                
                {/* Admin/Dashboard Link (Conditional) */}
                {user.role === "admin" && (
                  <Link 
                    to="/admin-panel" 
                    className={`
                      hover:text-blue-600 transition duration-150 text-sm
                      ${isActive('/admin-panel') 
                        ? 'text-blue-600 border-b-2 border-blue-600 pb-1' 
                        : 'text-gray-600'
                      }
                    `}
                  >
                    Admin
                  </Link>
                )}
              </div>
              
              {/* Icons and User Actions (Rightmost Block) */}
              <div className="flex items-center gap-4">
                
                {/* Search Icon */}
                {/* <button className="text-gray-600 hover:text-blue-600 transition duration-150">
                    <Search size={20} />
                </button> */}

                {/* Notification Bell with Red Badge */}
                {/* <div className="relative">
                  <Bell className="cursor-pointer text-gray-600 hover:text-blue-600" size={20} />
                  <span className="absolute top-0 right-0 transform translate-x-1 -translate-y-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </div> */}

                {/* Profile Icon */}
                <Link to="/profile" className="text-gray-600 hover:text-blue-600 p-1 rounded-full transition duration-150">
                    <User size={20} />
                </Link>
                
                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 text-gray-600 hover:text-red-600 font-medium text-sm transition"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </>
          ) : (
            // Non-logged in state (Login/Signup)
            <div className="flex items-center gap-4">
                <Link to="/login" className="text-gray-600 hover:text-blue-600 font-medium">
                  Login
                </Link>
                <Link 
                  to="/signup" 
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition duration-150 shadow-md"
                >
                  Signup
                </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}