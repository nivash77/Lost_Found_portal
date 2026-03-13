import express from "express";
const router = express.Router();
import { createClaim, getClaims, updateClaimStatus ,checkUserClaimStatus,getClaimsForReportedItems, getAllClaims} from "../controllers/claimController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

// Create claim
router.post("/", protect, createClaim);

// Get claims
router.get("/", protect, getClaims);

router.get("/all", protect, authorize("admin"), getAllClaims);
router.get("/reported", protect, getClaimsForReportedItems);
router.get("/check/:itemId", protect, checkUserClaimStatus);

// Approve / reject claim
router.put("/:id/status", protect, authorize("admin"), updateClaimStatus);

export default router;

