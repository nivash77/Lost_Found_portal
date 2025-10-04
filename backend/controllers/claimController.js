import Claim from "../models/Claim.js";
import Item from "../models/Item.js";
import jwt from "jsonwebtoken";
import { sendEmailForClaim } from "./sendEmailForClaim.js";
import{ sendStatusEmail } from "./sendEmailForClaim.js";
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
    let claims;
    if (req.user.role === "admin") {
      claims = await Claim.find().populate("item").populate("claimedBy");
    } else {
      claims = await Claim.find({ claimedBy: req.user._id }).populate("item");
    }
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
    const claim = await Claim.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    sendStatusEmail(status,claim);
    res.json(claim);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};
