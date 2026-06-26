import Sermon from "../models/Sermon.js";

// Get all sermons
export const getSermons = async (req, res) => {
  try {
    const sermons = await Sermon.find();
    res.status(200).json({ success: true, data: sermons });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single sermon
export const getSermon = async (req, res) => {
  try {
    const sermon = await Sermon.findById(req.params.id);
    if (!sermon) return res.status(404).json({ success: false, message: "Not found" });
    res.status(200).json({ success: true, data: sermon });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create sermon
export const createSermon = async (req, res) => {
  try {
    const sermon = await Sermon.create(req.body);
    res.status(201).json({ success: true, data: sermon });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update sermon
export const updateSermon = async (req, res) => {
  try {
    const sermon = await Sermon.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!sermon) return res.status(404).json({ success: false, message: "Not found" });
    res.status(200).json({ success: true, data: sermon });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete sermon
export const deleteSermon = async (req, res) => {
  try {
    const sermon = await Sermon.findByIdAndDelete(req.params.id);
    if (!sermon) return res.status(404).json({ success: false, message: "Not found" });
    res.status(200).json({ success: true, message: "Deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
