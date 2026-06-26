import FundraisingContributor from "../models/FundraisingContributor.js";
import Member from "../models/Member.js";

// ================= CREATE =================
export const createContributor = async (req, res) => {
  try {
    const {
      contributorType,
      member,
      fullName,
      phone,
      email,
      address,
      organizationName
    } = req.body;

    let finalFullName = fullName;

    // Auto-generate name from member
    if (contributorType === "Member" && member) {
      const m = await Member.findById(member);
      finalFullName = m
        ? `${m.firstName} ${m.lastName}`
        : "Unknown Member";
    }

    if (!finalFullName || finalFullName.trim() === "") {
      return res.status(400).json({
        message: "Full name is required"
      });
    }

    const contributor = await FundraisingContributor.create({
      contributorType,
      member: contributorType === "Member" ? member : null,
      fullName: finalFullName.trim(),
      phone,
      email,
      address,
      organizationName
    });

    res.status(201).json(contributor);

  } catch (error) {
    console.error("CREATE ERROR:", error);
    res.status(500).json({
      message: "Error creating contributor"
    });
  }
};

// ================= GET ALL =================
export const getContributors = async (req, res) => {
  try {
    const data = await FundraisingContributor.find()
      .populate("member")
      .sort({ createdAt: -1 });

    res.json(data);

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error fetching contributors"
    });
  }
};

// ================= GET BY ID =================
export const getContributorById = async (req, res) => {
  try {
    const data = await FundraisingContributor.findById(req.params.id)
      .populate("member");

    if (!data) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json(data);

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error fetching contributor"
    });
  }
};

// ================= UPDATE =================
export const updateContributor = async (req, res) => {
  try {
    const updated = await FundraisingContributor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate("member");

    res.json(updated);

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error updating contributor"
    });
  }
};

// ================= DELETE =================
export const deleteContributor = async (req, res) => {
  try {
    await FundraisingContributor.findByIdAndDelete(req.params.id);

    res.json({
      message: "Deleted successfully"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error deleting contributor"
    });
  }
};