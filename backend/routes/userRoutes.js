import express from "express";
import multer from "multer";
import { getUserProfile, updateUserProfile } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js"; // Correct import

const router = express.Router();

// Multer setup
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Routes
router.get("/me", protect, getUserProfile);
router.put("/me", protect, upload.single("profileImage"), updateUserProfile);

export default router;
