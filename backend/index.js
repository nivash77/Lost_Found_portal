// index.js - Entry point for backend
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
require("dotenv").config();

const app = express();


connectDB();


app.use(cors());
app.use(express.json());


// const authRoutes = require("./routes/authRoutes");
// const itemRoutes = require("./routes/itemRoutes");
// const claimRoutes = require("./routes/claimRoutes");
// const notificationRoutes = require("./routes/notificationRoutes");
// const locationRoutes = require("./routes/locationRoutes");

// app.use("/api/auth", authRoutes);
// app.use("/api/items", itemRoutes);
// app.use("/api/claims", claimRoutes);
// app.use("/api/notifications", notificationRoutes);
// app.use("/api/locations", locationRoutes);


app.get("/", (req, res) => {
  res.send("Lost & Found Portal API is running");
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
