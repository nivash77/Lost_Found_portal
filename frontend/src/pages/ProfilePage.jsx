
// import { useState, useEffect } from "react";
// import { useAuth } from "../context/AuthContext";
// import axios from "../api/axiosInstance";

// export default function ProfilePage() {
//   const { user, logout } = useAuth();
//   const [profile, setProfile] = useState(null);

//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         const { data } = await axios.get(`/users/${user._id}`);
//         setProfile(data);
//       } catch (error) {
//         console.error(error);
//         alert("❌ Error fetching profile.");
//       }
//     };
//     if (user) fetchProfile();
//   }, [user]);

//   if (!profile) {
//     return <div className="text-center mt-10 text-gray-600">Loading profile...</div>;
//   }

//   return (
//     <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-md mt-6">
//       <h2 className="text-3xl font-semibold mb-4 text-blue-700">My Profile</h2>
//       <div className="space-y-4">
//         <p><strong>Name:</strong> {profile.name}</p>
//         <p><strong>Email:</strong> {profile.email}</p>
//         <p><strong>Role:</strong> {profile.role || "User"}</p>
//         <p><strong>Claims Submitted:</strong> {profile.claims?.length || 0}</p>
//         <p><strong>Items Reported:</strong> {profile.reportedItems?.length || 0}</p>
//         <button
//           onClick={logout}
//           className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
//         >
//           Logout
//         </button>
//       </div>
//     </div>
//   );
// }



import { useState, useEffect, useCallback } from "react";

// =================================================================
// --- MOCK DEPENDENCIES (For standalone testing) ---
// Note: In a real app, these would be imported from separate files.
// =================================================================

const MOCK_PROFILE_DATA = {
    _id: "user-abc-123",
    name: "Jane Doe (Mock User)",
    email: "jane.doe@example.com",
    role: "Admin",
    claims: ["claim-1", "claim-2"],
    reportedItems: ["item-A", "item-B", "item-C"],
};

const useAuth = () => ({
    user: MOCK_PROFILE_DATA,
    logout: () => console.log("MOCK LOGOUT: User requested logout."),
});

const axios = {
    get: (url) => new Promise((resolve) => {
        console.log(`MOCK API Call: GET ${url}`);
        setTimeout(() => {
            resolve({ data: MOCK_PROFILE_DATA });
        }, 500);
    }),
};

// --- SHARED UI COMPONENTS ---

const ErrorDisplay = ({ message }) => (
  <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg text-center font-semibold mb-6">
    {message}
  </div>
);

const LoadingDisplay = () => (
  <div className="flex items-center justify-center p-8">
    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-600 mr-3"></div>
    <div className="text-xl font-bold text-gray-700">Loading Profile...</div>
  </div>
);


// =================================================================
// --- PROFILE PAGE COMPONENT (Styled for consistency) ---
// =================================================================

export default function ProfilePage() {
  const { user, logout } = useAuth(); 
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); 

  const displayError = useCallback((message) => {
    setError(message);
    setLoading(false);
  }, []);

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setError(null);

      if (!user?._id) {
        setLoading(false);
        displayError("Authentication Error: User session is not active.");
        return;
      }
      
      try {
        // Fetch profile data (using the mock axios)
        const { data } = await axios.get(`/users/${user._id}`);
        setProfile(data);
      } catch (err) {
        console.error("Error fetching profile:", err);
        displayError("Network/API Error: Failed to load profile details.");
      } finally {
        setLoading(false);
      }
    };
    
    if (user) {
      fetchProfile();
    } else {
        setLoading(false);
    }
  }, [user, displayError]); 

  // Handle Loading and Error states
  const renderContent = () => {
    if (loading) {
        return <LoadingDisplay />;
    }
    
    if (error || !profile) {
        return <ErrorDisplay message={error || "Internal Error: Profile data could not be parsed."} />;
    }

    const name = profile.name ?? "N/A";
    const email = profile.email ?? "N/A";
    const role = profile.role && profile.role.length > 0 ? profile.role : "User";
    const claimsCount = profile.claims?.length || 0;
    const reportedItemsCount = profile.reportedItems?.length || 0;

    return (
        <div className="max-w-3xl w-full bg-white p-8 rounded-xl 
                      shadow-2xl transition-all duration-300 hover:shadow-3xl transform hover:-translate-y-1">
          
          <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-8 tracking-tight">
            Your Account Profile
          </h2>
          
          <div className="space-y-4 text-gray-700 text-lg">
            
            {/* Detail Row: Name */}
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <strong className="text-gray-900 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-indigo-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
                Name
              </strong> 
              <span className="font-semibold text-gray-600">{name}</span>
            </div>

            {/* Detail Row: Email */}
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <strong className="text-gray-900 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-indigo-500" viewBox="0 0 20 20" fill="currentColor"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/></svg>
                Email
              </strong> 
              <span className="font-semibold text-gray-600">{email}</span>
            </div>

            {/* Detail Row: Role */}
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <strong className="text-gray-900 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-indigo-500" viewBox="0 0 20 20" fill="currentColor"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18H4a2 2 0 002 2h12a2 2 0 002-2v-1h-2v1zM6 16v-1a4 4 0 014-4h4a4 4 0 014 4v1h-2v-1a2 2 0 00-2-2h-4a2 2 0 00-2 2v1H6z"/></svg>
                Role
              </strong> 
              <span className="bg-indigo-100 text-indigo-800 text-sm font-medium px-3 py-1 rounded-full">{role}</span>
            </div>

            {/* Detail Row: Claims Submitted */}
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <strong className="text-gray-900 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-indigo-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v16a1 1 0 01-2 0V2a1 1 0 011.3-.954zM2.872 3.12a1 1 0 00-.999 1.409l.487 1.341 2.37-1.748-1.858-1.002zM15.128 3.12L17 4.122l-2.37 1.748.487-1.34A1 1 0 0015.128 3.12zm-3.8 2.5a1 1 0 00-1.456.34L8.766 8.56a1 1 0 001.456.34l1.006-2.698a1 1 0 00-.34-1.456z" clipRule="evenodd"/></svg>
                Claims Submitted
              </strong> 
              <span className="font-bold text-lg text-indigo-600">{claimsCount}</span>
            </div>

            {/* Detail Row: Items Reported */}
            <div className="flex justify-between items-center py-3">
              <strong className="text-gray-900 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-indigo-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/></svg>
                Items Reported
              </strong> 
              <span className="font-bold text-lg text-indigo-600">{reportedItemsCount}</span>
            </div>
          </div>
          
          <button
            onClick={logout}
            className="mt-10 w-full bg-red-600 text-white font-semibold tracking-wide py-3 rounded-xl hover:bg-red-700 transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-red-500 focus:ring-opacity-50"
            aria-label="Logout"
          >
            <div className="flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 001 1h8a1 1 0 001-1v-2a1 1 0 10-2 0v2H4V4h7v2a1 1 0 102 0V4a1 1 0 00-1-1H3zm13.293 7.293a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414l-2.293-2.293 2.293-2.293a1 1 0 00-1.414-1.414l-3 3z" clipRule="evenodd"/></svg>
              Sign Out
            </div>
          </button>
          
          <p className="mt-8 text-center text-xs text-yellow-600 bg-yellow-100 p-2 rounded-lg border border-yellow-300">
            NOTE: This component uses **mock data** and mock API calls for demonstration purposes.
          </p>
        </div>
    );
  };

  return (
    // FULL PAGE CONTAINER (Guarantees responsive background and centering)
    <div className="min-h-screen flex items-start justify-center py-10 px-4 
                    bg-gradient-to-br from-gray-900 via-gray-800 to-blue-900">
        {renderContent()}
    </div>
  );
}
