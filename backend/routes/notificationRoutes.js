import express from "express";
const router = express.Router();
import {getUserNotifications} from "../controllers/notificationController.js";
import { protect } from "../middleware/authMiddleware.js";

// Get notifications
router.get("/", protect, getUserNotifications);

export default router;
