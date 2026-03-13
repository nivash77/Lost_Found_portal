import User from "../models/user.js";
import bcrypt from "bcryptjs";
import axios from "axios";
import keys from "../config/keys.js"; // contains imgbbAPIKey
import FormData from "form-data";
// GET /api/users/me
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password"); // exclude password
    if (!user) return res.status(404).json({ msg: "User not found" });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

// PUT /api/users/me
export const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ msg: "User not found" });

    // Update fields
    if (req.body.name) user.name = req.body.name;
    if (req.body.email) user.email = req.body.email;

    if (req.body.password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(req.body.password, salt);
    }

    // Handle profile image upload to ImgBB
    if (req.file) {
      const formData = new FormData();
      formData.append("image", req.file.buffer.toString("base64"));

      const response = await axios.post(
        `https://api.imgbb.com/1/upload?key=${keys.imgbbAPIKey}`,
        formData,
        { headers: formData.getHeaders() }
      );

      user.profileImage = response.data.data.url;
    }

    await user.save();

    const { password, ...userData } = user.toObject(); // exclude password in response
    res.json({ user: userData });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

// GET /api/users/admins
export const getAdmins = async (req, res) => {
  try {
    const admins = await User.find({ role: "admin" }).select("name email _id");
    res.json(admins);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};
