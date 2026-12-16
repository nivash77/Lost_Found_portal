import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axiosInstance";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });
  const navigate = useNavigate();

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/auth/register", form, {
        headers: { "Content-Type": "application/json" },
      });

      alert("Signup successful!");
      localStorage.setItem("token", res.data.token);
      navigate("/");
    } catch (err) {
      console.error(err);
      const msg =
        err.response?.data?.msg ||
        err.response?.data?.message ||
        "Signup failed";
      alert(msg);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100 w-full">
      {/* Left Side - Hidden on mobile, fixed on desktop */}
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-600 text-white flex-col justify-between p-8 lg:p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white rounded-full blur-3xl" />
        </div>
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100 w-full">
      {/* Left Side - Hidden on mobile, fixed on desktop */}
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-600 text-white flex-col justify-between p-8 lg:p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white rounded-full blur-3xl" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center mb-16">
            <span className="text-3xl">🔍</span>
            <span className="text-xl font-bold ml-3">Lost & Found</span>
          </div>

          <h1 className="text-4xl lg:text-5xl font-extrabold mb-6 leading-tight">Find What Matters.</h1>
          <h2 className="text-2xl lg:text-3xl font-bold text-cyan-100 mb-6">Reconnect & Give Back.</h2>
          <p className="text-base lg:text-lg font-light mt-8 leading-relaxed text-cyan-50">
            Join our community dedicated to reuniting people with their lost belongings. Because every item holds a story, and everyone deserves a happy ending.
          </p>
        </div>

        <div className="relative z-10">
          <p className="text-xs lg:text-sm text-cyan-100 opacity-80">
            "In a world where things go missing, we help them find their way home."
          </p>
        </div>
      </div>

      {/* Right Side - Scrollable form */}
      <div className="w-full md:w-1/2 bg-white flex flex-col overflow-y-auto">
        <div className="flex-grow flex flex-col justify-center px-6 sm:px-8 lg:px-12 py-8 sm:py-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-gray-800">Create Account</h2>
          <p className="text-xs sm:text-sm text-gray-500 mb-6 sm:mb-8">Join our community of caring people</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="pt-2">
              <label htmlFor="name" className="text-xs sm:text-sm text-gray-500 block mb-1">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                value={form.name}
                onChange={handleFormChange}
                className="w-full h-9 sm:h-10 border-b-2 border-gray-300 focus:border-cyan-500 focus:outline-none transition duration-150 text-sm p-0"
                required
              />
            </div>

            <div className="pt-2">
              <label htmlFor="email" className="text-xs sm:text-sm text-gray-500 block mb-1">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={form.email}
                onChange={handleFormChange}
                className="w-full h-9 sm:h-10 border-b-2 border-gray-300 focus:border-cyan-500 focus:outline-none transition duration-150 text-sm p-0"
                required
              />
            </div>

            <div className="pt-2">
              <label htmlFor="password" className="text-xs sm:text-sm text-gray-500 block mb-1">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={form.password}
                onChange={handleFormChange}
                className="w-full h-9 sm:h-10 border-b-2 border-gray-300 focus:border-cyan-500 focus:outline-none transition duration-150 text-sm p-0"
                required
              />
            </div>

            <div className="pt-4">
              <label htmlFor="role" className="text-xs sm:text-sm text-gray-500 block mb-1">
                Account Type
              </label>
              <select
                id="role"
                className="w-full h-9 sm:h-10 border border-gray-300 p-2 rounded-lg focus:ring-cyan-500 focus:border-cyan-500 transition duration-150 text-sm"
                value={form.role}
                onChange={handleFormChange}
              >
                <option value="student">Student</option>
                <option value="citizen">Citizen</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full h-10 sm:h-12 flex items-center justify-center bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition duration-300 mt-6 text-sm sm:text-base"
            >
              Get Started
              <span className="ml-2 text-lg">&gt;</span>
            </button>
          </form>
        </div>

        {/* Footer area */}
        <div className="px-6 sm:px-8 lg:px-12 py-4 sm:py-6 border-t border-gray-100 bg-gray-50">
          <p className="text-xs sm:text-sm text-center text-gray-600">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-cyan-600 font-semibold hover:underline"
            >
              Sign In
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
