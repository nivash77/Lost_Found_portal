import Location from "../models/Location.js";

// Add new location 
export const addLocation = async (req, res) => {
  try {
    const { name, address, coordinates } = req.body;

    const newLocation = new Location({ name, address, coordinates });
    await newLocation.save();

    res.json(newLocation);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

// Get all locations
export const getLocations = async (req, res) => {
  try {
    const locations = await Location.find();
    res.json(locations);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};
