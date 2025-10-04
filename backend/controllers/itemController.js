import Item from "../models/Item.js";
import User from "../models/user.js";
import axios from "axios";
import FormData from "form-data";
import keys from "../config/keys.js";
import { sendEmail } from "./sendEmailController.js";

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

    const newItem = new Item({
      title: req.body.title,
      description: req.body.description,
      type: req.body.type,
      photos: photoUrls,
      reportedBy: req.body.userId,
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
    const items = await Item.find().populate("reportedBy").populate("location");
    res.json(items);
  } catch (error) {
    res.status(500).send("Server Error");
  }
};
