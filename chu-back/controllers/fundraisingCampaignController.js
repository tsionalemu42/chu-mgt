import FundraisingCampaign from "../models/FundraisingCampaign.js";

// CREATE
export const createCampaign = async (req, res) => {
  try {
    const data = await FundraisingCampaign.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating campaign" });
  }
};

// GET ALL
export const getCampaigns = async (req, res) => {
  try {
    const data = await FundraisingCampaign.find()
      .populate("fundraising")
      .populate("ministry")
      .populate("createdBy")
      .sort({ createdAt: -1 });

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching campaigns" });
  }
};

// GET BY ID
export const getCampaignById = async (req, res) => {
  try {
    const data = await FundraisingCampaign.findById(req.params.id)
      .populate("fundraising")
      .populate("ministry")
      .populate("createdBy");

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching campaign" });
  }
};

// UPDATE
export const updateCampaign = async (req, res) => {
  try {
    const data = await FundraisingCampaign.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
      .populate("fundraising")
      .populate("ministry")
      .populate("createdBy");

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating campaign" });
  }
};

// DELETE
export const deleteCampaign = async (req, res) => {
  try {
    await FundraisingCampaign.findByIdAndDelete(req.params.id);
    res.json({ message: "Campaign deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error deleting campaign" });
  }
};