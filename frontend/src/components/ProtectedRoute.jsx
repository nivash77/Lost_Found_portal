import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, isAuthReady } = useAuth();

  // Wait until AuthContext finishes checking localStorage
  if (!isAuthReady) {
    return <div className="text-center mt-10 text-gray-600">Loading...</div>;
  }

  // Once ready → redirect if user not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
