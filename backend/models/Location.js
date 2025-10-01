const mongoose = require("mongoose");

const locationSchema = new mongoose.Schema({
  name: { type: String },
  address: { type: String },
  coordinates: {
    lat: { type: Number },
    lng: { type: Number }
  }
});

module.exports = mongoose.model("Location", locationSchema);
