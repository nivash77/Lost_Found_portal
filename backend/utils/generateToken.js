import jwt from "jsonwebtoken";
import keys from "../config/keys";

const generateToken = (user) => {
  return jwt.sign({ id: user._id, role: user.role }, keys.jwtSecret, { expiresIn: "1d" });
};

module.exports = generateToken;
