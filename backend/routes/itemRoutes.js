import express from "express";
const router = express.Router();
import { protect } from "../middleware/authMiddleware.js";
import { getItems, addItem } from "../controllers/itemController.js";
import multer from "multer";

const storage = multer.memoryStorage();
const upload = multer({ storage });


router.get("/", protect, getItems);


router.post("/", protect, upload.array("photos"), addItem);

export default router;
