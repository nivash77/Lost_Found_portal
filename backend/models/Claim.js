import mongoose from "mongoose";

const claimSchema = new mongoose.Schema({
  item: { type: mongoose.Schema.Types.ObjectId, ref: "Item", required: true },
  description: { type: String ,required:true},
  claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
  adminVotes: [{
    admin: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    vote: { type: String, enum: ["approved", "rejected"], required: true },
    timestamp: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now }
});

const Claim = mongoose.model("Claim", claimSchema);

export default Claim;