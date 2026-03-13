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
    <div className="flex min-h-screen bg-gray-100">
      {/* Left Side */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-purple-800 via-indigo-700 to-fuchsia-600 text-white flex-col justify-between p-12 relative">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 10% 20%, #ffffff, transparent 60%), radial-gradient(circle at 80% 90%, #ffffff, transparent 70%)",
          }}
        ></div>

        <div className="relative z-10">
          <div className="flex items-center mb-16">
            <span className="h-6 w-6 border-2 border-white rounded-full mr-1"></span>
            <span className="h-6 w-6 border-2 border-white rounded-full ml-1"></span>
            <span className="text-xl font-semibold ml-2">LOGO</span>
          </div>

          <h1 className="text-5xl font-extrabold mb-4">Welcome Page</h1>
          <p className="text-lg font-light mt-8">Sign up to get access</p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex w-full md:w-1/2 bg-white flex-col justify-between">
        <div className="flex-grow flex flex-col justify-center px-8 sm:px-12 py-10">
          <h2 className="text-3xl font-bold mb-8 text-gray-800">Sign Up</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="pt-2">
              <label htmlFor="name" className="text-sm text-gray-500 block mb-1">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                value={form.name}
                onChange={handleFormChange}
                className="w-full h-10 border-b-2 border-gray-300 focus:border-purple-600 focus:outline-none transition duration-150 p-0"
                required
              />
            </div>

            <div className="pt-2">
              <label htmlFor="email" className="text-sm text-gray-500 block mb-1">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={form.email}
                onChange={handleFormChange}
                className="w-full h-10 border-b-2 border-gray-300 focus:border-purple-600 focus:outline-none transition duration-150 p-0"
                required
              />
            </div>

            <div className="pt-2">
              <label htmlFor="password" className="text-sm text-gray-500 block mb-1">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={form.password}
                onChange={handleFormChange}
                className="w-full h-10 border-b-2 border-gray-300 focus:border-purple-600 focus:outline-none transition duration-150 p-0"
                required
              />
            </div>

            <div className="pt-4">
              <label htmlFor="role" className="text-sm text-gray-500 block mb-1">
                Account Type
              </label>
              <select
                id="role"
                className="w-full border border-gray-300 p-2 rounded-lg focus:ring-purple-500 focus:border-purple-500 transition duration-150"
                value={form.role}
                onChange={handleFormChange}
              >
                <option value="student">Student</option>
                <option value="citizen">Citizen</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full h-12 flex items-center justify-center bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition duration-300 mt-6"
            >
              CONTINUE
              <span className="ml-2 text-xl">&gt;</span>
            </button>
          </form>
        </div>

        {/* Footer area pinned to bottom */}
        <div className="px-8 sm:px-12 py-6 border-t border-gray-100 bg-gray-50">
          <p className="text-sm text-center text-gray-600">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-purple-600 font-semibold hover:underline"
            >
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
