import nodemailer from "nodemailer";
import keys from "../config/keys.js";
import Item from "../models/Item.js";
import User from "../models/user.js";

// ---- Send email for a new claim ----
export const sendEmailForClaim = async (itemId, claim) => {
  try {
    console.log("Sending email for claim...");

    const item = await Item.findById(itemId).populate("location");
    if (!item) throw new Error("Item not found");
    if (item.type !== "found") throw new Error("Item is not a found item");

    const owner = await User.findById(item.reportedBy);
    if (!owner) throw new Error("Item owner not found");

    const claimedByUser = await User.findById(claim.claimedBy);
    if (!claimedByUser) throw new Error("Claimed by user not found");

    // Use secure SSL connection (port 465) instead of service shortcut
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true, // must be true for port 465
      auth: {
        user: keys.SMTP_MAIL,
        pass: keys.SMTP_PASS, // Use Gmail App Password
      },
    });

    const photoHTML = item.photos
      ?.map(
        url =>
          `<img src="${url}" alt="Item Photo" style="max-width:200px; margin-right:10px; border-radius:8px;" />`
      )
      .join("") || "";

    const htmlMessage = `
      <div style="font-family:Arial, sans-serif; color:#333;">
        <h2 style="color:#0077cc;">Claim on Found Item: ${item.title}</h2>
        <p>Dear ${owner.name},</p>
        <p>Your found item "<b>${item.title}</b>" has received a claim from a user.</p>
        <div>${photoHTML}</div>
        <p><b>Claim Details:</b></p>
        <p>${claim.description}</p>
        <p><b>Claimer Info:</b></p>
        <p>Name: ${claimedByUser.name}</p>
        <p>Email: ${claimedByUser.email}</p>
        <p style="font-size:14px; color:#555;">- Lost & Found Portal</p>
      </div>
    `;

    await transporter.sendMail({
      from: `"Lost & Found Portal" <${keys.SMTP_MAIL}>`,
      to: owner.email,
      subject: `Claim on Found Item: ${item.title}`,
      html: htmlMessage,
    });

    console.log("Claim email sent successfully!");
  } catch (err) {
    console.error("Error sending claim email:", err);
  }
};

// ---- Send email when claim status changes ----
export const sendStatusEmail = async (status, claim) => {
  try {
    const item = await Item.findById(claim.item);
    if (!item) throw new Error("Item not found");

    const claimedByUser = await User.findById(claim.claimedBy);
    const foundByUser = await User.findById(item.reportedBy);
    if (!claimedByUser || !foundByUser) throw new Error("User not found");

    const subject = `Your claim on item "${item.title}" status`;

    let message;
    if (status === "approved") {
      message = `Dear ${claimedByUser.name},

Congratulations! Your claim on the item "${item.title}" has been approved. Please contact ${foundByUser.email}.

Regards,
Lost & Found Portal`;
    } else {
      message = `Dear ${claimedByUser.name},

Your claim on the item "${item.title}" has been ${status}.

Regards,
Lost & Found Portal`;
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: keys.SMTP_MAIL,
        pass: keys.SMTP_PASS, // Gmail App Password
      },
    });

    await transporter.sendMail({
      from: `"Lost & Found Portal" <${keys.SMTP_MAIL}>`,
      to: claimedByUser.email,
      subject,
      text: message,
    });

    console.log("Status email sent successfully!");
  } catch (err) {
    console.error("Error sending status email:", err);
  }
};
