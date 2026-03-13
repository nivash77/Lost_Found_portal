import Item from "../models/Item.js";
import User from "../models/user.js";
import axios from "axios";
import FormData from "form-data";
import keys from "../config/keys.js";
import { sendEmail } from "./sendEmailController.js";
import Claim from "../models/Claim.js";
import jwt from "jsonwebtoken";
export const addItem = async (req, res) => {
  try {
    const photoUrls = [];

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const formData = new FormData();
        formData.append("image", file.buffer.toString("base64"));

        const response = await axios.post(
          `https://api.imgbb.com/1/upload?key=${keys.imgbbAPIKey}`,
          formData,
          { headers: formData.getHeaders() }
        );
        photoUrls.push(response.data.data.url);
      }
    }

   // Add near the top of addItem
const token = req.headers.authorization?.split(" ")[1];
console.log("Token:", token);
if (!token) return res.status(401).json({ msg: "No token, authorization denied" });
const userId = jwt.decode(token)?.id;
if (!userId) return res.status(401).json({ msg: "Invalid token" });

// Then when creating new item:
const newItem = new Item({
  title: req.body.title,
  description: req.body.description,
  type: req.body.type,
  photos: photoUrls,
  reportedBy: userId, // ✅ always use token
  location: req.body.locationId
});


    await newItem.save();
    sendEmail({ body: { itemId: newItem._id } }, { 
  json: () => {}, 
  status: () => ({ send: () => {} }) 
});
    res.json(newItem);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
};



export const getItems = async (req, res) => {
  try {
    //const items = await Item.find().populate("reportedBy").populate("location");
     const currentUserId = req.user.id; // or req.user._id, depending on your auth setup
    // const items = await Item.find({ reportedBy: { $ne: currentUserId } })
    const items = await Item.find()
      .populate("reportedBy")
      .populate("location");
    res.json(items);
  } catch (error) {
    res.status(500).send("Server Error");
  }
};


export const updateItemStatus = async (req, res) => {
  try{
    const { status } = req.body;
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ msg: "No token, authorization denied" });
    const userId = jwt.decode(token)?.id;
    if (!userId) return res.status(401).json({ msg: "Invalid token" });
    const itemId=req.params.id;
    if(status==="resolved"){
    const claim= await Claim.findOne({item:itemId,status:"approved"});
    if(!claim){
      return res.status(400).json({msg:"No approved claim found for this item"});
    }
    const itemOfUser=await Item.findById(itemId);
    if(!itemOfUser){

      return res.status(404).json({msg:"Item not found"});
    }
    if(itemOfUser.reportedBy.toString()!==userId||itemOfUser.type==="lost"){
    const item = await Item.findByIdAndUpdate(
      itemId,
      { status },
      { new: true }
    );

    res.json(item);
  }
  else{
    res.status(400).json({msg:"item is found type means the reporter cannot update the status"});
  }
  }
  else{
    res.status(400).json({msg:"you only status update on the resolved"});
  }
    
  }
  catch(error){
    console.error(error);
    res.status(500).send("Server Error");
  }
}
export const getFoundPendingClaimedItems = async (req, res) => {
  try {
    const items = await Item.find({
      type: "found",
      status: { $in: ["pending", "claimed"] },
    }).populate("reportedBy").populate("location");

    res.json(items);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
};