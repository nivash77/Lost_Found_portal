// import axios from "axios";

// const instance = axios.create({
//   baseURL: "http://localhost:5000/api", // your backend
// });

// // Attach token automatically
// instance.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export default instance;

import axios from "axios";

let logoutFn = null; // placeholder for logout function

// Allow AuthContext to inject its logout function
export const setLogoutFunction = (fn) => {
  logoutFn = fn;
};

const instance = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Attach JWT token automatically
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle expired or invalid token globally
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      const message = error.response.data?.msg?.toLowerCase() || "";
      if (message.includes("token") || message.includes("expired")) {
        if (logoutFn) logoutFn(); // call logout from AuthContext
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/login"; // redirect to login page
      }
    }
    return Promise.reject(error);
  }
);

export default instance;
