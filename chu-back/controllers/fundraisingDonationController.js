import FundraisingDonation from "../models/FundraisingDonation.js";

// ================= CREATE =================
export const createDonation = async (req, res) => {
  try {
    const donation = await FundraisingDonation.create(req.body);
    res.status(201).json(donation);
  } catch (error) {
    console.error("CREATE DONATION ERROR:", error);
    res.status(500).json({ message: "Error creating donation" });
  }
};

// ================= GET ALL =================
export const getDonations = async (req, res) => {
  try {
    const donations = await FundraisingDonation.find()
      .populate("campaign")
      .populate("contributor")
      .sort({ createdAt: -1 });

    res.json(donations);
  } catch (error) {
    console.error("GET DONATIONS ERROR:", error);
    res.status(500).json({ message: "Error fetching donations" });
  }
};

// ================= GET BY ID =================
export const getDonationById = async (req, res) => {
  try {
    const donation = await FundraisingDonation.findById(req.params.id)
      .populate("campaign")
      .populate("contributor");

    if (!donation) {
      return res.status(404).json({ message: "Donation not found" });
    }

    res.json(donation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching donation" });
  }
};

// ================= UPDATE =================
export const updateDonation = async (req, res) => {
  try {
    const updated = await FundraisingDonation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
      .populate("campaign")
      .populate("contributor");

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating donation" });
  }
};

// ================= DELETE =================
export const deleteDonation = async (req, res) => {
  try {
    await FundraisingDonation.findByIdAndDelete(req.params.id);
    res.json({ message: "Donation deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error deleting donation" });
  }
};