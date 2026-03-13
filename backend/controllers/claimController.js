import Claim from "../models/Claim.js";
import Item from "../models/Item.js";
import jwt from "jsonwebtoken";
import { sendEmailForClaim, sendVoteNotificationEmail, sendFinalStatusEmail } from "./sendEmailForClaim.js";
// Create a claim
export const createClaim = async (req, res) => {
  try {
    // Destructure request body
    const { itemId, description } = req.body;

    // Validate request
    if (!itemId || !description) {
      return res.status(400).json({ msg: "ItemId and description are required" });
    }

    // Extract user from token
    const header = req.header("Authorization");
    const token = header?.replace("Bearer ", "");
    if (!token) return res.status(401).json({ msg: "No token, authorization denied" });

    const userId = jwt.decode(token)?.id;
    if (!userId) return res.status(401).json({ msg: "Invalid token" });

    // Create new claim
    const newClaim = new Claim({
      item: itemId,
      description,
      claimedBy: userId
    });
    await newClaim.save();

    
    // Send email asynchronously, errors are logged but won't block response
    sendEmailForClaim(itemId, newClaim)
    .then(() => console.log("Claim email sent successfully"))
    .catch(err => console.error("Email error:", err));
    
    // Update item status to "claimed"
    await Item.findByIdAndUpdate(itemId, { status: "claimed" });
    // Respond to client
    res.status(201).json({ msg: "Claim created successfully", claim: newClaim });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// Get claims for logged-in user
export const getClaims = async (req, res) => {
  try {
   // const claims = await Claim.find({ claimedBy: req.user._id })
   const claims = await Claim.find({ claimedBy: req.user._id })
      .populate("item")
      .populate("claimedBy", "name email");

    res.json(claims);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

// Approve
export const updateClaimStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const claimId = req.params.id;
    const adminId = req.user._id;

    // Get all admins
    const User = (await import("../models/user.js")).default;
    const allAdmins = await User.find({ role: "admin" }).select("_id name email");

    // Check if admin already voted
    const claim = await Claim.findById(claimId).populate("item").populate("claimedBy");
    if (!claim) return res.status(404).json({ msg: "Claim not found" });

    const existingVote = claim.adminVotes.find(v => v.admin.toString() === adminId.toString());
    if (existingVote) return res.status(400).json({ msg: "Admin already voted" });

    // Add vote
    claim.adminVotes.push({ admin: adminId, vote: status });

    // Check if all admins voted
    if (claim.adminVotes.length === allAdmins.length) {
      // Calculate result
      const approveCount = claim.adminVotes.filter(v => v.vote === "approved").length;
      const rejectCount = claim.adminVotes.filter(v => v.vote === "rejected").length;
      const finalStatus = approveCount > rejectCount ? "approved" : "rejected";
      claim.status = finalStatus;

      // Send final emails
      await sendFinalStatusEmail(finalStatus, claim, allAdmins);
    } else {
      // Send notification to other admins
      await sendVoteNotificationEmail(status, claim, req.user, allAdmins);
    }

    await claim.save();
    res.json(claim);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

// ✅ Check if current user already claimed a specific item
export const checkUserClaimStatus = async (req, res) => {
  try {
    const { itemId } = req.params;
    if (!itemId) {
      return res.status(400).json({ msg: "Item ID is required" });
    }

    // Get current user from middleware (req.user set by protect)
    const userId = req.user._id;

    // Find claim by same user and same item
    const existingClaim = await Claim.findOne({ item: itemId, claimedBy: userId });

    if (existingClaim) {
      return res.status(200).json({
        alreadyClaimed: true,
        claim: existingClaim,
      });
    } else {
      return res.status(200).json({
        alreadyClaimed: false,
      });
    }
  } catch (err) {
    console.error("Error checking claim status:", err);
    res.status(500).json({ msg: "Server error while checking claim status" });
  }
};

// ✅ Get claims for items reported by the current logged-in user
export const getClaimsForReportedItems = async (req, res) => {
  try {
    // Current logged-in user (from middleware)
    const userId = req.user._id;

    // 1️⃣ Find all items reported by this user
    const userItems = await Item.find({ reportedBy: userId }).select("_id");

    // If user hasn't reported anything
    if (!userItems || userItems.length === 0) {
      return res.status(200).json([]);
    }

    // 2️⃣ Get all claims made on those items
    const claims = await Claim.find({ item: { $in: userItems.map((i) => i._id) } })
      .populate("item", "title description type status createdAt") // show item details
      .populate("claimedBy", "name email") // show claimant details
      .sort({ createdAt: -1 }); // latest first

    res.status(200).json(claims);
  } catch (err) {
    console.error("Error fetching claims for reported items:", err);
    res.status(500).json({ msg: "Server error while fetching claims for reported items" });
  }
};

// ✅ Get all claims (admin only)
export const getAllClaims = async (req, res) => {
  try {
    const claims = await Claim.find({})
      .populate("item", "title description type status createdAt")
      .populate("claimedBy", "name email")
      .populate("adminVotes.admin", "name email")
      .sort({ createdAt: -1 });
    res.status(200).json(claims);
  } catch (err) {
    console.error("Error fetching all claims:", err);
    res.status(500).json({ msg: "Server error while fetching all claims" });
  }
};
