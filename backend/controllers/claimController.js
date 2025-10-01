import Claim from "../models/Claim.js";
import Item from "../models/Item.js";

// Create a claim
export const createClaim = async (req, res) => {
  try {
    const { itemId } = req.body;

    const newClaim = new Claim({
      item: itemId,
      claimedBy: req.user._id
    });

    await newClaim.save();

    // Update item status to "claimed"
    await Item.findByIdAndUpdate(itemId, { status: "claimed" });

    res.json(newClaim);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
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

// Approve / reject claim (admin only)
export const updateClaimStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const claim = await Claim.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(claim);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};
