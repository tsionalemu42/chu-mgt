import Member from "../models/Member.js";

// ================= GET ALL MEMBERS =================
export const getMembers = async (req, res) => {
  try {
    const members = await Member.find()
      .populate("ministries")
      .populate("church")
      .sort({ createdAt: -1 });

    res.json(members); // ✅ ALWAYS return array
  } catch (error) {
    res.status(500).json({ message: "Error fetching members" });
  }
};

// ================= GET BY ID =================
export const getMemberById = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id)
      .populate("ministries")
      .populate("church");

    if (!member) {
      return res.status(404).json({ message: "Member not found" });
    }

    res.json(member);
  } catch (error) {
    res.status(500).json({ message: "Error fetching member" });
  }
};

// ================= CREATE MEMBER =================
export const createMember = async (req, res) => {
  try {
    const data = req.body;

    if (!data.firstName || !data.lastName) {
      return res.status(400).json({
        message: "First name and last name are required",
      });
    }

    const member = await Member.create({
      ...data,
      dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : null,
      joinedDate: data.joinedDate ? new Date(data.joinedDate) : new Date(),
    });

    res.status(201).json(member); // ✅ return created record
  } catch (error) {
    res.status(500).json({ message: "Error creating member" });
  }
};

// ================= UPDATE MEMBER =================
export const updateMember = async (req, res) => {
  try {
    const updated = await Member.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        dateOfBirth: req.body.dateOfBirth
          ? new Date(req.body.dateOfBirth)
          : undefined,
        joinedDate: req.body.joinedDate
          ? new Date(req.body.joinedDate)
          : undefined,
      },
      { new: true }
    )
      .populate("ministries")
      .populate("church");

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error updating member" });
  }
};

// ================= DELETE MEMBER =================
export const deleteMember = async (req, res) => {
  try {
    await Member.findByIdAndDelete(req.params.id);
    res.json({ message: "Member deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting member" });
  }
};

export const getMembersCount = async (req, res) => {
  try {
    const count = await Member.countDocuments();
    res.json({ count });
  } catch (error) {
    res.status(500).json({
      message: "Error counting members",
    });
  }
};