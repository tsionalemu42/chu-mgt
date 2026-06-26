import Fundraising from "../models/Fundraising.js";

// ================= CREATE =================
export const createFundraising = async (req, res) => {
  try {

    const {
      name,
      description,
      status,
      ministry,
      members,
    } = req.body;

    // VALIDATION
    if (!name) {
      return res.status(400).json({
        message: "Fundraising name is required",
      });
    }

    const fundraising = await Fundraising.create({
      name,
      description,
      status,
      ministry,
      members,
    });

    // POPULATE AFTER CREATE
    const populatedFundraising =
      await Fundraising.findById(fundraising._id)
        .populate("ministry")
        .populate("members");

    res.status(201).json(populatedFundraising);

  } catch (error) {

    console.error("Create fundraising error:", error);

    res.status(500).json({
      message: "Error creating fundraising",
      error,
    });
  }
};

// ================= GET ALL =================
export const getFundraisings = async (req, res) => {
  try {

    const fundraisings = await Fundraising.find()
      .populate("ministry")
      .populate("members")
      .sort({ createdAt: -1 });

    res.json(fundraisings);

  } catch (error) {

    console.error("Get fundraisings error:", error);

    res.status(500).json({
      message: "Error fetching fundraisings",
      error,
    });
  }
};

// ================= GET BY ID =================
export const getFundraisingById = async (req, res) => {
  try {

    const fundraising = await Fundraising.findById(req.params.id)
      .populate("ministry")
      .populate("members");

    if (!fundraising) {
      return res.status(404).json({
        message: "Fundraising not found",
      });
    }

    res.json(fundraising);

  } catch (error) {

    console.error("Get fundraising error:", error);

    res.status(500).json({
      message: "Error fetching fundraising",
      error,
    });
  }
};

// ================= UPDATE =================
export const updateFundraising = async (req, res) => {
  try {

    const fundraising = await Fundraising.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    )
      .populate("ministry")
      .populate("members");

    if (!fundraising) {
      return res.status(404).json({
        message: "Fundraising not found",
      });
    }

    res.json(fundraising);

  } catch (error) {

    console.error("Update fundraising error:", error);

    res.status(500).json({
      message: "Error updating fundraising",
      error,
    });
  }
};

// ================= DELETE =================
export const deleteFundraising = async (req, res) => {
  try {

    const fundraising =
      await Fundraising.findByIdAndDelete(req.params.id);

    if (!fundraising) {
      return res.status(404).json({
        message: "Fundraising not found",
      });
    }

    res.json({
      message: "Fundraising deleted successfully",
    });

  } catch (error) {

    console.error("Delete fundraising error:", error);

    res.status(500).json({
      message: "Error deleting fundraising",
      error,
    });
  }
};