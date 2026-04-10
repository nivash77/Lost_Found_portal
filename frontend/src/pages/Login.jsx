// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await fetch("http://localhost:5000/api/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await res.json();
//       if (res.ok) {
//         login(data.user); // store user in context/localStorage
//         navigate("/");
//       } else {
//         alert(data.message || "Invalid credentials");
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Login failed");
//     }
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-100">
//       <form onSubmit={handleSubmit} className="bg-white p-8 shadow-md rounded-lg w-96">
//         <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
//         <input
//           type="email"
//           placeholder="Email"
//           className="w-full border p-2 mb-4 rounded"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           className="w-full border p-2 mb-6 rounded"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />
//         <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
//           Login
//         </button>
//         <p className="text-sm text-center mt-4">
//           Don’t have an account?{" "}
//           <a href="/signup" className="text-blue-600 hover:underline">
//             Sign up
//           </a>
//         </p>
//       </form>
//     </div>
//   );
// }





import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaTwitter, FaFacebookF } from "react-icons/fa"; 

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        login(data.user);
        localStorage.setItem("token", data.token); // Store token in localStorage
        navigate("/");
      } else {
        alert(data.message || "Invalid credentials");
      }
    } catch (err) {
      console.error(err);
      alert("Login failed");
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100 w-full">
      
      {/* Container for the split design */}
      {/* Left Side: Gradient Welcome Panel */}
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-600 text-white flex-col justify-between p-8 lg:p-12 relative overflow-hidden">
          
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-white rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10">
            {/* Logo */}
            <div className="flex items-center mb-16">
              <span className="text-3xl">🔍</span>
              <span className="text-xl font-bold ml-3">Lost & Found</span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-extrabold mb-6 leading-tight">Welcome Back.</h1>
            <h2 className="text-2xl lg:text-3xl font-bold text-cyan-100 mb-6">Reunite & Recover.</h2>
            <p className="text-base lg:text-lg font-light mt-8 leading-relaxed text-cyan-50">
              Help us return lost items to their owners. Every connection counts, and together we make a difference.
            </p>
          </div>

          <div className="relative z-10">
            <p className="text-xs lg:text-sm text-cyan-100 opacity-80">
              "Lost items, found community. That's the power of caring together."
            </p>
          </div>
        </div>
        
        {/* Right Side: Sign In Form Panel - Scrollable */}
        <div className="w-full md:w-1/2 bg-white flex flex-col overflow-y-auto">
          <div className="flex-grow flex flex-col justify-center px-6 sm:px-8 lg:px-12 py-8 sm:py-10">
            <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-gray-800">Welcome Back</h2>
            <p className="text-xs sm:text-sm text-gray-500 mb-6 sm:mb-8">Sign in to your account</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Email Input */}
            <div className="pt-4">
                <label htmlFor="email" className="text-xs sm:text-sm text-gray-500 block mb-1">Email Address</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-9 sm:h-10 border-b-2 border-gray-300 focus:border-cyan-500 focus:outline-none transition duration-150 text-sm p-0"
                    required
                />
            </div>

            {/* Password Input */}
            <div className="pt-4">
                <label htmlFor="password" className="text-xs sm:text-sm text-gray-500 block mb-1">Password</label>
                <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-9 sm:h-10 border-b-2 border-gray-300 focus:border-cyan-500 focus:outline-none transition duration-150 text-sm p-0"
                    required
                />
            </div>
            
            <button 
              type="submit" 
              className="w-full h-10 sm:h-12 flex items-center justify-center bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition duration-300 mt-8 text-sm sm:text-base"
            >
              Sign In 
              <span className="ml-2 text-lg">&gt;</span>
            </button>
          </form>

          {/* Signup Link */}
          <p className="text-xs sm:text-sm text-center mt-6">
            Don’t have an account?{" "}
            <a href="/signup" className="text-cyan-600 font-semibold hover:underline">
              Sign up
            </a>
          </p>
        </div>

        {/* Footer */}
        <div className="px-6 sm:px-8 lg:px-12 py-4 sm:py-6 border-t border-gray-100 bg-gray-50">
          <p className="text-xs sm:text-sm text-center text-gray-600">
            © 2026 Lost & Found Portal. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}