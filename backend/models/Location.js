import mongoose from "mongoose";

const locationSchema = new mongoose.Schema({
  name: { type: String },
  address: { type: String },
  coordinates: {
    lat: { type: Number },
    lng: { type: Number }
  }
});

const location = mongoose.model("Location", locationSchema);
export default location;
