import nodemailer from "nodemailer";
import keys from "../config/keys.js";
import Item from "../models/Item.js";
import User from "../models/user.js";
import Location from "../models/Location.js";

export const sendEmail = async (req, res) => {
  try {
    const { itemId } = req.body;

    // 1️⃣ Find item and related data
    const item = await Item.findById(itemId).populate("location");
    if (!item) return res.status(404).json({ msg: "Item not found" });

    const postedByUser = await User.findById(item.reportedBy);
    if (!postedByUser) return res.status(404).json({ msg: "User not found" });

    const location = await Location.findById(item.location);
    if (!location) return res.status(404).json({ msg: "Location not found" });

    // 2️⃣ Setup Gmail SMTP transporter
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: keys.SMTP_MAIL, // your Gmail address
        pass: keys.SMTP_PASS, // your Gmail App Password
      },
      tls: {
        rejectUnauthorized: false, // optional, remove if SSL works fine
      },
    });

    // 3️⃣ Build subject + message
    let subject, messageHeader;
    if (item.type === "lost") {
      subject = `Lost Item Alert: ${item.title}`;
      messageHeader = `<p>A new item has been reported as <b>LOST</b>.</p>`;
    } else if (item.type === "found") {
      subject = `Found Item Alert: ${item.title}`;
      messageHeader = `<p>A new item has been reported as <b>FOUND</b>.</p>`;
    } else {
      return res.status(400).json({ msg: "Invalid item type" });
    }

    const contactHTML = `<p><b>Contact:</b> ${postedByUser.email}</p>`;

    let photoHTML = "";
    if (item.photos && item.photos.length > 0) {
      photoHTML = `
        <div style="margin-top:10px;">
          ${item.photos
            .map(
              (url) =>
                `<img src="${url}" alt="Item Photo" style="max-width:200px; margin-right:10px; border-radius:8px;" />`
            )
            .join("")}
        </div>
      `;
    }

    const htmlMessage = `
      <div style="font-family:Arial, sans-serif; color:#333;">
        <h2 style="color:#0077cc;">${subject}</h2>
        ${messageHeader}
        <p><b>Title:</b> ${item.title}</p>
        <p><b>Location:</b> ${location.address || "Not specified"}</p>
        <p><b>Coordinates:</b> Latitude: ${location.coordinates.latitude || "N/A"}, Longitude: ${location.coordinates.longitude || "N/A"}</p>
        <p><b>Description:</b> ${item.description || "No description available"}</p>
        ${photoHTML}
        ${contactHTML}
        <br/>
        <p style="font-size:14px; color:#555;">- Lost & Found Portal</p>
      </div>
    `;

    // 4️⃣ Get all recipients except the poster
    const recipients = await User.find({ _id: { $ne: postedByUser._id } });

    let sentCount = 0;
    let failedCount = 0;

    // 5️⃣ Send emails sequentially
    for (const user of recipients) {
      try {
        await transporter.sendMail({
          from: `"Lost & Found Portal" <${keys.SMTP_MAIL}>`,
          to: user.email,
          subject,
          html: htmlMessage,
        });
        sentCount++;
      } catch (mailErr) {
        failedCount++;
      }
    }

    // 6️⃣ Return summary
    const summary = `Summary → Total: ${recipients.length}, Sent: ${sentCount}, Failed: ${failedCount}`;
    return res.json({ msg: summary });
  } catch (err) {
    return res.status(500).json({ msg: "Server Error", error: err.message });
  }
};
