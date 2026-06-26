import Ministry from "../models/Ministry.js";
import Member from "../models/Member.js";

// ================= GET ALL =================
export const getMinistries = async (req, res) => {
  try {
    const ministries = await Ministry.find()
    .populate("leader");

    const result = await Promise.all(
      ministries.map(async (m) => {
        const count = await Member.countDocuments({
          ministries: m._id,
        });

        return {
          ...m.toObject(),
          memberCount: count,
        };
      })
    );

    res.json(result); // ✅ ALWAYS ARRAY
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= GET ONE =================
export const getMinistry = async (req, res) => {
  try {
    const ministry = await Ministry.findById(req.params.id)
    .populate("leader");

    if (!ministry) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json(ministry); // ✅ FIXED
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= GET MEMBERS =================
export const getMinistryMembers = async (req, res) => {
  try {
    const members = await Member.find({
      ministries: req.params.id,
    });

    res.json(members); // ✅ ARRAY
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= CREATE =================
export const createMinistry = async (req, res) => {
  try {
    const ministry = await Ministry.create(req.body);
    res.status(201).json(ministry); // ✅ FIXED
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= UPDATE =================
export const updateMinistry = async (req, res) => {
  try {
    const ministry = await Ministry.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!ministry) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json(ministry); // ✅ FIXED
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= DELETE =================
export const deleteMinistry = async (req, res) => {
  try {
    const ministry = await Ministry.findByIdAndDelete(req.params.id);

    if (!ministry) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json({ message: "Deleted successfully" }); // ✅ OK
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};