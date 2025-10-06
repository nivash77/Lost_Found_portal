import { Link } from "react-router-dom";
import { Bell } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-blue-700 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        <Link to="/" className="text-2xl font-semibold">Lost & Found Portal</Link>
        <div className="flex items-center gap-6">
          <Link to="/report-lost" className="hover:text-yellow-200">Report Lost</Link>
          <Link to="/report-found" className="hover:text-yellow-200">Report Found</Link>
          <Link to="/claims" className="hover:text-yellow-200">Claims</Link>
          <Link to="/admin" className="hover:text-yellow-200">Admin</Link>
          <Bell className="cursor-pointer hover:text-yellow-200" />
        </div>
      </div>
    </nav>
  );
}
