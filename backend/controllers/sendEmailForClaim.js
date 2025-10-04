import nodemailer from "nodemailer";
import keys from "../config/keys.js";
import Item from "../models/Item.js";
import User from "../models/user.js";

export const sendEmailForClaim = async (itemId, claim) => {
  console.log("Sending email for claim...");

  const item = await Item.findById(itemId).populate("location");
  if (!item) throw new Error("Item not found");
  if (item.type !== "found") throw new Error("Item is not a found item");

  const owner = await User.findById(item.reportedBy);
  console.log("Item owner:", owner);
  if (!owner) throw new Error("Item owner not found");

  const claimedByUser = await User.findById(claim.claimedBy);
  if (!claimedByUser) throw new Error("Claimed by user not found");

  const transporter = nodemailer.createTransport({
    service: keys.SMTP_SERVICE,
    auth: { user: keys.SMTP_MAIL, pass: keys.SMTP_PASS },
  });

  const photoHTML = item.photos
    .map(
      url => `<img src="${url}" alt="Item Photo" style="max-width:200px; margin-right:10px; border-radius:8px;" />`
    )
    .join("");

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
};


export const sendStatusEmail= async (status,claim) => {
  try{
    const item= await Item.findById(claim.item);
    if(!item) throw new Error("Item not found");
    const claimedByUser= await User.findById(claim.claimedBy);
    const foundByUser= await User.findById(item.reportedBy);
    if(!foundByUser) throw new Error("Found by user not found");
    if(!claimedByUser) throw new Error("Claimed by user not found");
    const subject=`Your claim on item "${item.title}" status`;
    let message;
    if(status=="approved"){
      message=`Dear ${claimedByUser.name},\n\nCongratulations! Your claim on the item "${item.title}" has been approved. Please contact me ${foundByUser.email}.\n\nRegards,\nLost & Found Portal`;
    }
    else{
     message=`Dear ${claimedByUser.name},\n\nYour claim on the item "${item.title}" has been ${status}.\n\nRegards,\nLost & Found Portal`;
    }
    const transporter = nodemailer.createTransport({
    service: keys.SMTP_SERVICE,
    auth: { user: keys.SMTP_MAIL, pass: keys.SMTP_PASS },
  });
    await transporter.sendMail({
    from: `"Lost & Found Portal" <${keys.SMTP_MAIL}>`,
    to: claimedByUser.email,
    subject,
    text: message,
  });
    console.log("Status email sent successfully!");

  }
  catch(err){
    console.error("Error sending status email:", err);
  }
}
