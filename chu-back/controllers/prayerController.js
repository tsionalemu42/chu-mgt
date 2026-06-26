import Prayer from "../models/Prayer.js";

// Get all prayers
export const getPrayers = async (req, res) => {
  try {
    const prayers = await Prayer.find();
    res.status(200).json({ success: true, data: prayers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single prayer
export const getPrayer = async (req, res) => {
  try {
    const prayer = await Prayer.findById(req.params.id);
    if (!prayer) return res.status(404).json({ success: false, message: "Not found" });
    res.status(200).json({ success: true, data: prayer });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create prayer
export const createPrayer = async (req, res) => {
  try {
    const prayer = await Prayer.create(req.body);
    res.status(201).json({ success: true, data: prayer });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update prayer
export const updatePrayer = async (req, res) => {
  try {
    const prayer = await Prayer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!prayer) return res.status(404).json({ success: false, message: "Not found" });
    res.status(200).json({ success: true, data: prayer });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete prayer
export const deletePrayer = async (req, res) => {
  try {
    const prayer = await Prayer.findByIdAndDelete(req.params.id);
    if (!prayer) return res.status(404).json({ success: false, message: "Not found" });
    res.status(200).json({ success: true, message: "Deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
