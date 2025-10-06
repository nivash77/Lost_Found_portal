import { Link, useNavigate } from "react-router-dom";
import { Bell, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-blue-700 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        <Link to="/" className="text-2xl font-semibold">
          Lost & Found Portal
        </Link>

        <div className="flex items-center gap-6">
          {user ? (
            <>
              <Link to="/report-lost" className="hover:text-yellow-200">
                Report Lost
              </Link>
              <Link to="/report-found" className="hover:text-yellow-200">
                Report Found
              </Link>
              <Link to="/claims" className="hover:text-yellow-200">
                Claims
              </Link>
              {user.role === "admin" && (
                <Link to="/admin" className="hover:text-yellow-200">
                  Admin
                </Link>
              )}
              <Bell className="cursor-pointer hover:text-yellow-200" />
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium">{user.name}</span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm transition"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-yellow-200">
                Login
              </Link>
              <Link to="/signup" className="hover:text-yellow-200">
                Signup
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
