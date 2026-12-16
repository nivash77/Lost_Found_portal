import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  type: { type: String, enum: ["lost", "found"], required: true },
  photos: [{ type: String }],
  location: { type: mongoose.Schema.Types.ObjectId, ref: "Location" },
  reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  status: { type: String, enum: ["pending", "claimed", "resolved"], default: "pending" },
  createdAt: { type: Date, default: Date.now }
});

const item=mongoose.model("Item",itemSchema);
export default item;