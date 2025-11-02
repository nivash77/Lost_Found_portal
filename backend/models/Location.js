import mongoose from "mongoose";

const locationSchema = new mongoose.Schema({
  name: { type: String },
  address: { type: String },
  coordinates: {
    latitude: { type: Number },
    longitude: { type: Number }
  }
});

const location = mongoose.model("Location", locationSchema);
export default location;
