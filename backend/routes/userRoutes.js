import express from "express";
import multer from "multer";
import { getUserProfile, updateUserProfile, getAdmins } from "../controllers/userController.js";
import { protect, authorize } from "../middleware/authMiddleware.js"; // Correct import

const router = express.Router();

// Multer setup
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Routes
router.get("/me", protect, getUserProfile);
router.put("/me", protect, upload.single("profileImage"), updateUserProfile);
router.get("/admins", protect, authorize("admin"), getAdmins);

export default router;
