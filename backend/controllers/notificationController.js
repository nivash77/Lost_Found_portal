import Notification from "../models/Notification.js";

// Get all notifications
export const getUserNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(notifications);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

// add new notification 
 export const addNotification = async (req, res) => {
  try {
    const { userId, message } = req.body;

    const newNotification = await Notification.create({
      user: userId,
      message
    });

    res.json(newNotification);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

