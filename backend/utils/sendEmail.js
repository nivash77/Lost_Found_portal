import nodemailer from "nodemailer";
import keys from "../config/keys.js";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: keys.emailAPIKey,
    pass: keys.emailAPISecret,
  },
});

const sendEmail = async (to, subject, text) => {
  const mailOptions = {
    from: keys.emailAPIKey,
    to,
    subject,
    text,
  };
  await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;
