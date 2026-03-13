import { Link, useNavigate, useLocation } from "react-router-dom";
import { Bell, LogOut, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // ✅ Improved active link logic
  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  const PrimaryLinks = [
    { to: "/", label: "Home" },
    ...(user?.role !== "admin" ? [
      { to: "/report-lost", label: "Report Lost" },
      { to: "/report-found", label: "Report Found" },
    ] : []),
  ];

  return (
    <nav className="bg-white text-gray-800 shadow-sm border-b border-gray-200">
      <div className="container mx-auto flex justify-between items-center px-6 py-3">
        {/* Left: Logo */}
        <Link to="/" className="text-xl font-bold text-gray-800">
          Lost & Found Portal
        </Link>

        {/* Right: Navigation */}
        <div className="flex items-center gap-6">
          {user ? (
            <>
              <div className="flex items-center gap-6 font-medium">
                {PrimaryLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`hover:text-blue-600 transition duration-150 text-sm ${
                      isActive(link.to)
                        ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                        : "text-gray-600"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}

                {/* Claims Link for Admin */}
                {user.role === "admin" && (
                  <Link
                    to="/claims"
                    className={`hover:text-blue-600 transition duration-150 text-sm ${
                      isActive("/claims")
                        ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                        : "text-gray-600"
                    }`}
                  >
                    Claims
                  </Link>
                )}

                {/* Admin Link */}
                {user.role === "admin" && (
                  <Link
                    to="/admin-panel"
                    className={`hover:text-blue-600 transition duration-150 text-sm ${
                      isActive("/admin-panel")
                        ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                        : "text-gray-600"
                    }`}
                  >
                    Admin
                  </Link>
                )}
              </div>

              {/* Icons and Actions */}
              <div className="flex items-center gap-4">
                {/* Profile Icon */}
                <Link
                  to="/profile"
                  className={`p-1 rounded-full transition duration-150 ${
                    isActive("/profile")
                      ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                      : "text-gray-600 hover:text-blue-600"
                  }`}
                >
                  <User size={20} />
                </Link>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 text-gray-600 hover:text-red-600 font-medium text-sm transition"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </>
          ) : (
            // Not Logged In
            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className={`text-sm font-medium ${
                  isActive("/login")
                    ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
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
