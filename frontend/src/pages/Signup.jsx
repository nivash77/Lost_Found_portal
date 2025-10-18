// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "../api/axiosInstance";

// export default function Signup() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "student", // add default role if required by backend
//   });
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await axios.post("/auth/register", form, {
//         headers: { "Content-Type": "application/json" },
//       });

//       const data = res.data;

//       // success
//       alert("Signup successful! Please log in.");
//       navigate("/login");
//     } catch (err) {
//       console.error(err);
//       // backend sends { msg: "..." } in error
//       const msg =
//         err.response?.data?.msg ||
//         err.response?.data?.message ||
//         "Signup failed";
//       alert(msg);
//     }
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-8 shadow-md rounded-lg w-96"
//       >
//         <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>

//         <input
//           type="text"
//           placeholder="Name"
//           className="w-full border p-2 mb-4 rounded"
//           value={form.name}
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//           required
//         />

//         <input
//           type="email"
//           placeholder="Email"
//           className="w-full border p-2 mb-4 rounded"
//           value={form.email}
//           onChange={(e) => setForm({ ...form, email: e.target.value })}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           className="w-full border p-2 mb-6 rounded"
//           value={form.password}
//           onChange={(e) => setForm({ ...form, password: e.target.value })}
//           required
//         />

//         {/* Optional role selector */}
//         <select
//           className="w-full border p-2 mb-6 rounded"
//           value={form.role}
//           onChange={(e) => setForm({ ...form, role: e.target.value })}
//         >
//           <option value="student">Student</option>
//           <option value="citizen">Citizen</option>
//         </select>

//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
//         >
//           Sign Up
//         </button>

//         <p className="text-sm text-center mt-4">
//           Already have an account?{" "}
//           <a href="/login" className="text-blue-600 hover:underline">
//             Login
//           </a>
//         </p>
//       </form>
//     </div>
//   );
// }





import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axiosInstance";
import { FaTwitter, FaFacebookF } from "react-icons/fa"; 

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
      localStorage.setItem("token", res.data.token); // Store token in localStorage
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
    // CHANGE 1: Use h-screen for the full viewport height
    <div className="flex items-center justify-center min-h-screen h-screen bg-gray-100 p-4">
      
      {/* Container for the split design */}
      {/* CHANGE 2: Removed max-w-5xl, increased min-h, use h-full to fill parent */}
      <div className="flex w-full h-full min-h-[600px] max-h-full shadow-2xl rounded-xl overflow-hidden">
        
        {/* Left Side: Gradient Welcome Panel */}
        <div className="hidden md:flex flex-col justify-between p-12 w-1/2 bg-gradient-to-br from-purple-800 via-indigo-700 to-fuchsia-600 text-white relative">
          
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 10% 20%, #ffffff, transparent 60%), radial-gradient(circle at 80% 90%, #ffffff, transparent 70%)' }}></div>
          
          <div className="relative z-10">
            {/* Logo */}
            <div className="flex items-center mb-16">
              <span className="h-6 w-6 border-2 border-white rounded-full mr-1"></span>
              <span className="h-6 w-6 border-2 border-white rounded-full ml-1"></span>
              <span className="text-xl font-semibold ml-2">LOGO</span>
            </div>

            <h1 className="text-5xl font-extrabold mb-4">Welcome Page</h1>
            <p className="text-lg font-light mt-8">Sign up to get access</p>
          </div>
          
          <p className="text-sm relative z-10">www.yoursite.com</p>
        </div>
        
        {/* Right Side: Sign Up Form Panel */}
        {/* CHANGE 3: Added h-full to ensure it matches the left panel's height */}
        <div className="w-full md:w-1/2 p-8 sm:p-12 bg-white flex flex-col justify-center h-full">
          <h2 className="text-3xl font-bold mb-8 text-gray-800">Sign Up</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Name Input */}
            <div className="pt-2">
                <label htmlFor="name" className="text-sm text-gray-500 block mb-1">Full Name</label>
                <input
                    type="text"
                    id="name"
                    value={form.name}
                    onChange={handleFormChange}
                    className="w-full h-10 border-b-2 border-gray-300 focus:border-purple-600 focus:outline-none transition duration-150 p-0"
                    required
                />
            </div>

            {/* Email Input */}
            <div className="pt-2">
                <label htmlFor="email" className="text-sm text-gray-500 block mb-1">Email Address</label>
                <input
                    type="email"
                    id="email"
                    value={form.email}
                    onChange={handleFormChange}
                    className="w-full h-10 border-b-2 border-gray-300 focus:border-purple-600 focus:outline-none transition duration-150 p-0"
                    required
                />
            </div>

            {/* Password Input */}
            <div className="pt-2">
                <label htmlFor="password" className="text-sm text-gray-500 block mb-1">Password</label>
                <input
                    type="password"
                    id="password"
                    value={form.password}
                    onChange={handleFormChange}
                    className="w-full h-10 border-b-2 border-gray-300 focus:border-purple-600 focus:outline-none transition duration-150 p-0"
                    required
                />
            </div>
            
            {/* Role Selector */}
            <div className="pt-4">
              <label htmlFor="role" className="text-sm text-gray-500 block mb-1">Account Type</label>
              <select
                id="role"
                className="w-full border border-gray-300 p-2 rounded-lg focus:ring-purple-500 focus:border-purple-500 transition duration-150"
                value={form.role}
                onChange={handleFormChange}
              >
                <option value="student">Student</option>
                <option value="citizen">Citizen</option>
              </select>
            </div>

            {/* Continue Button */}
            <button 
              type="submit" 
              className="w-full h-12 flex items-center justify-center bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition duration-300 mt-6"
            >
              CONTINUE 
              <span className="ml-2 text-xl">&gt;</span>
            </button>
          </form>

          {/* Social Media Links */}
          <p className="text-center text-sm text-gray-500 mt-6 mb-4">or Connect with Social Media</p>
          
          <div className="space-y-3">
            <button className="w-full flex items-center justify-center py-2 border border-blue-400 text-blue-400 rounded-lg hover:bg-blue-50 transition duration-150">
              <FaTwitter className="mr-2" /> Sign Up With Twitter
            </button>
            <button className="w-full flex items-center justify-center py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-150">
              <FaFacebookF className="mr-2" /> Sign Up With Facebook
            </button>
          </div>

          {/* Login Link */}
          <p className="text-sm text-center mt-6">
            Already have an account?{" "}
            <a href="/login" className="text-purple-600 font-semibold hover:underline">
              Login
            </a>
          </p>
          
        </div>
      </div>
    </div>
  );
}