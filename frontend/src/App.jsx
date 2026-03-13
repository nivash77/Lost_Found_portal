// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import Home from "./pages/Home";
// import ReportLost from "./pages/ReportLost";
// import ReportFound from "./pages/ReportFound";
// import ItemDetails from "./pages/ItemDetails";
// import Claims from "./pages/Claims";
// import AdminPanel from "./pages/AdminPanel";
// import ProtectedRoute from "./components/ProtectedRoute";
// import { AuthProvider, useAuth } from "./context/AuthContext";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import FoundItemsWithClaim from "./pages/FoundItemsWithClaim";

// // Wrapper component for FoundItems route
// function FoundItemsPage() {
//   const { user } = useAuth(); // ✅ now safe, inside AuthProvider
//   return <FoundItemsWithClaim userId={user?._id} />;
// }

// export default function App() {
//   return (
//     <Router>
//       <AuthProvider>
//         <div className="flex flex-col min-h-screen bg-gray-50">
//           <Navbar />
//           <main className="flex-grow container mx-auto p-6">
//             <Routes>
//               <Route path="/login" element={<Login />} />
//               <Route path="/signup" element={<Signup />} />

//               {/* Protected pages */}
//               <Route
//                 path="/"
//                 element={
//                   <ProtectedRoute>
//                     <Home />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/report-lost"
//                 element={
//                   <ProtectedRoute>
//                     <ReportLost />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/report-found"
//                 element={
//                   <ProtectedRoute>
//                     <ReportFound />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/item/:id"
//                 element={
//                   <ProtectedRoute>
//                     <ItemDetails />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/claims"
//                 element={
//                   <ProtectedRoute>
//                     <Claims />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/found-items"
//                 element={
//                   <ProtectedRoute>
//                     <FoundItemsPage />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/admin"
//                 element={
//                   <ProtectedRoute>
//                     <AdminPanel />
//                   </ProtectedRoute>
//                 }
//               />
//             </Routes>
//           </main>
//           <Footer />
//         </div>
//       </AuthProvider>
//     </Router>
//   );
// }



import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ReportLost from "./pages/ReportLost";
import ReportFound from "./pages/ReportFound";
import ItemDetails from "./pages/ItemDetails";
import Claims from "./pages/Claims";
import AdminPanel from "./pages/AdminPanel";
import ProtectedRoute from "./components/ProtectedRoute";
import ProfilePage from "./pages/ProfilePage"; 
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import FoundItemsWithClaim from "./pages/FoundItemsWithClaim";

// Helper component to pass user ID to FoundItemsWithClaim
function FoundItemsPage() {
  const { user } = useAuth();
  return <FoundItemsWithClaim userId={user?._id} />;
}

// ------------------------------------------------------------------
// LAYOUT COMPONENT: Conditionally renders Navbar and Footer
// ------------------------------------------------------------------
const Layout = ({ children }) => {
  const location = useLocation();
  
  // Paths where the Navbar and Footer should be hidden for a full-screen experience
  const hideChromePaths = ['/login', '/signup']; 
  const shouldHideChrome = hideChromePaths.includes(location.pathname);

  // Conditional class for the main content area padding
  const mainClass = shouldHideChrome ? "flex-grow" : "flex-grow container mx-auto p-6";

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      
      {/* Navbar is rendered only on non-auth pages */}
      {!shouldHideChrome && <Navbar />}
      
      {/* Main content area */}
      <main className={mainClass}>
        {children}
      </main>
      
      {/* Footer is rendered only on non-auth pages */}
      {!shouldHideChrome && <Footer />}
    </div>
  );
};

// ------------------------------------------------------------------
// APP COMPONENT
// ------------------------------------------------------------------
export default function App() {
  return (
    <Router>
      <AuthProvider>
        <Layout>
          <Routes>
            {/* Public/Auth pages - Will be full-screen */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected pages - Will show Navbar/Footer */}
            <Route
              path="/"
              element={<ProtectedRoute><Home /></ProtectedRoute>}
            />
            <Route
              path="/report-lost"
              element={<ProtectedRoute><ReportLost /></ProtectedRoute>}
            />
            <Route
              path="/report-found"
              element={<ProtectedRoute><ReportFound /></ProtectedRoute>}
            />
            <Route
              path="/item/:id"
              element={<ProtectedRoute><ItemDetails /></ProtectedRoute>}
            />
            <Route
              path="/claims"
              element={<ProtectedRoute><Claims /></ProtectedRoute>}
            />
            <Route
              path="/found-items"
              element={<ProtectedRoute><FoundItemsPage /></ProtectedRoute>}
            />
            <Route
              path="/admin-panel"
              element={<ProtectedRoute><AdminPanel /></ProtectedRoute>}
            />
            <Route
              path="/profile" // ROUTE FOR PROFILE PAGE
              element={<ProtectedRoute><ProfilePage /></ProtectedRoute>}
            />
          </Routes>
        </Layout>
      </AuthProvider>
    </Router>
  );
}
