import express from "express";
import keys from "../config/keys.js";

const router = express.Router();

router.get("/google-maps-key", (req, res) => {
  res.json({ googleMapsAPIKey: keys.googleMapsAPIKey });
});

export default router;
