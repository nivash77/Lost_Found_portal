import nodemailer from "nodemailer";
import keys from "../config/keys.js";
import Item from "../models/Item.js";
import User from "../models/user.js";
import Location from "../models/Location.js"; // important for populate

// ---- Reusable transporter ----
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: keys.SMTP_MAIL,
    pass: keys.SMTP_PASS,
  },
  tls: {
    rejectUnauthorized: false, 
  },
});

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

    const photoHTML = item.photos
      ?.map(
        (url) =>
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

// ---- Send notification to other admins when one votes ----
export const sendVoteNotificationEmail = async (vote, claim, votingAdmin, allAdmins) => {
  try {
    const item = await Item.findById(claim.item);
    if (!item) throw new Error("Item not found");

    const claimedByUser = await User.findById(claim.claimedBy);
    const foundByUser = await User.findById(item.reportedBy);
    if (!claimedByUser || !foundByUser) throw new Error("User not found");

    const subject = `Admin Vote on Claim for Item "${item.title}"`;

    const message = `Dear Admin,\n\nAdmin ${votingAdmin.name} (${votingAdmin.email}) has voted "${vote}" on the claim for item "${item.title}".\n\nClaim Details:\n- Item: ${item.title}\n- Description: ${item.description}\n- Claimed by: ${claimedByUser.name} (${claimedByUser.email})\n- Reported by: ${foundByUser.name} (${foundByUser.email})\n- Claim Description: ${claim.description}\n\nContact Emails:\n- Voting Admin: ${votingAdmin.email}\n- Reported By: ${foundByUser.email}\n- Claimed By: ${claimedByUser.email}\n\nPlease review and cast your vote.\n\nRegards,\nLost & Found Portal`;

    const otherAdmins = allAdmins.filter(admin => admin._id.toString() !== votingAdmin._id.toString());

    if (otherAdmins.length > 0) {
      await transporter.sendMail({
        from: `"Lost & Found Portal" <${keys.SMTP_MAIL}>`,
        to: otherAdmins.map(a => a.email),
        subject,
        text: message,
      });
      console.log("Vote notification email sent to other admins!");
    }
  } catch (err) {
    console.error("Error sending vote notification email:", err);
  }
};

// ---- Send final status email ----
export const sendFinalStatusEmail = async (status, claim, allAdmins) => {
  try {
    const item = await Item.findById(claim.item);
    if (!item) throw new Error("Item not found");

    const claimedByUser = await User.findById(claim.claimedBy);
    const foundByUser = await User.findById(item.reportedBy);
    if (!claimedByUser || !foundByUser) throw new Error("User not found");

    const adminDetails = allAdmins.map(a => `${a.name} (${a.email})`).join(", ");

    let subject, message;

    if (status === "approved") {
      subject = `Claim Approved for Item "${item.title}"`;

      // Email to reportedBy
      const reportedByMessage = `Dear ${foundByUser.name},\n\nYour reported item "${item.title}" has been approved for claim.\n\nItem Details:\n- Title: ${item.title}\n- Description: ${item.description}\n- Type: ${item.type}\n\nClaim Details:\n- Claimed by: ${claimedByUser.name} (${claimedByUser.email})\n- Claim Description: ${claim.description}\n\nAdmin Details: ${adminDetails}\n\nPlease hand over the item to any admin.\n\nRegards,\nLost & Found Portal`;

      await transporter.sendMail({
        from: `"Lost & Found Portal" <${keys.SMTP_MAIL}>`,
        to: foundByUser.email,
        subject,
        text: reportedByMessage,
      });

      // Email to claimedBy
      const claimedByMessage = `Dear ${claimedByUser.name},\n\nYour claim for item "${item.title}" has been approved.\n\nItem Details:\n- Title: ${item.title}\n- Description: ${item.description}\n- Type: ${item.type}\n\nReported by: ${foundByUser.name} (${foundByUser.email})\n\nAdmin Details: ${adminDetails}\n\nPlease collect the item from any admin.\n\nRegards,\nLost & Found Portal`;

      await transporter.sendMail({
        from: `"Lost & Found Portal" <${keys.SMTP_MAIL}>`,
        to: claimedByUser.email,
        subject,
        text: claimedByMessage,
      });

    } else {
      subject = `Claim Rejected for Item "${item.title}"`;

      const rejectionMessage = `Dear User,\n\nThe claim for item "${item.title}" has been rejected.\n\nItem Details:\n- Title: ${item.title}\n- Description: ${item.description}\n- Type: ${item.type}\n\nRegards,\nLost & Found Portal`;

      await transporter.sendMail({
        from: `"Lost & Found Portal" <${keys.SMTP_MAIL}>`,
        to: [claimedByUser.email, foundByUser.email],
        subject,
        text: rejectionMessage,
      });
    }

    console.log("Final status email sent successfully!");
  } catch (err) {
    console.error("Error sending final status email:", err);
  }
};
