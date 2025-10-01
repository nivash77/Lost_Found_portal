import express from "express";
const router = express.Router();
import {addLocation, getLocations} from "../controllers/locationController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";


// Add new location
router.post("/", protect, authorize("admin"),addLocation);

// Get all locations
router.get("/", protect, getLocations);

export default router;
