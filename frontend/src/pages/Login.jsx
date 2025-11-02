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
    // CHANGE 1: Use h-screen for the full viewport height
    <div className="flex items-center justify-center min-h-screen h-screen bg-gray-100 p-4">
      
      {/* Container for the split design */}
      {/* CHANGE 2: Removed max-w-5xl, increased min-h, use h-full to fill parent */}
      <div className="flex w-full h-full min-h-[550px] shadow-2xl rounded-xl overflow-hidden">
        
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
            <p className="text-lg font-light mt-8">Sign in to continue access</p>
          </div>
        </div>
        
        {/* Right Side: Sign In Form Panel */}
        {/* CHANGE 3: Added h-full to ensure it matches the left panel's height */}
        <div className="w-full md:w-1/2 p-8 sm:p-12 bg-white flex flex-col justify-center h-full">
          <h2 className="text-3xl font-bold mb-8 text-gray-800">Sign In</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Email Input */}
            <div className="pt-4">
                <label htmlFor="email" className="text-sm text-gray-500 block mb-1">Email Address</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-10 border-b-2 border-gray-300 focus:border-purple-600 focus:outline-none transition duration-150 p-0"
                    required
                />
            </div>

            {/* Password Input */}
            <div className="pt-4">
                <label htmlFor="password" className="text-sm text-gray-500 block mb-1">Password</label>
                <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-10 border-b-2 border-gray-300 focus:border-purple-600 focus:outline-none transition duration-150 p-0"
                    required
                />
            </div>
            
            <button 
              type="submit" 
              className="w-full h-12 flex items-center justify-center bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition duration-300 mt-8"
            >
              CONTINUE 
              <span className="ml-2 text-xl">&gt;</span>
            </button>
          </form>

          {/* Social Media Links */}
          {/* <p className="text-center text-sm text-gray-500 mt-6 mb-4">or Connect with Social Media</p> */}
          
          {/* <div className="space-y-3">
            <button className="w-full flex items-center justify-center py-2 border border-blue-400 text-blue-400 rounded-lg hover:bg-blue-50 transition duration-150">
              <FaTwitter className="mr-2" /> Sign In With Twitter
            </button>
            <button className="w-full flex items-center justify-center py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-150">
              <FaFacebookF className="mr-2" /> Sign In With Facebook
            </button>
          </div> */}

          {/* Signup Link */}
          <p className="text-sm text-center mt-6">
            Don’t have an account?{" "}
            <a href="/signup" className="text-purple-600 font-semibold hover:underline">
              Sign up
            </a>
          </p>
          
        </div>
      </div>
    </div>
  );
}