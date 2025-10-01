import express from "express";
const router = express.Router();
import { createClaim, getClaims, updateClaimStatus } from "../controllers/claimController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

// Create claim
router.post("/", protect, createClaim);

// Get claims
router.get("/", protect, getClaims);

// Approve / reject claim
router.put("/:id/status", protect, authorize("admin"), updateClaimStatus);

export default router;

