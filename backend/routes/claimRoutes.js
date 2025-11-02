import express from "express";
const router = express.Router();
import { createClaim, getClaims, updateClaimStatus ,checkUserClaimStatus,getClaimsForReportedItems} from "../controllers/claimController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

// Create claim
router.post("/", protect, createClaim);

// Get claims
router.get("/", protect, getClaims);

router.get("/reported", protect, getClaimsForReportedItems);

// Approve / reject claim
router.put("/:id/status", protect, updateClaimStatus);
router.get("/check/:itemId", protect, checkUserClaimStatus);

export default router;

