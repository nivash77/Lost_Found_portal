const nodemailer = require("nodemailer");
const keys = require("../config/keys");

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
