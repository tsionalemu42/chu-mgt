import Announcement from "../models/Announcement.js";

/* ===========================
   CREATE ANNOUNCEMENT
=========================== */
export const createAnnouncement = async (req, res) => {
  try {
    const {
      title,
      message,
      category,
      priority,
      announcementDate,
      expiryDate,
      status,
      targetAudience,
      attachment,
      createdBy,
    } = req.body;

    if (!title || !message) {
      return res.status(400).json({
        message: "Title and Message are required",
      });
    }

    const announcement = await Announcement.create({
      title,
      message,
      category,
      priority,
      announcementDate,
      expiryDate,
      status,
      targetAudience,
      attachment,
      createdBy,
    });

    res.status(201).json(announcement);

  } catch (error) {
    console.error("CREATE ANNOUNCEMENT ERROR:", error);

    res.status(500).json({
      message: "Error creating announcement",
      error: error.message,
    });
  }
};

/* ===========================
   GET ALL ANNOUNCEMENTS
=========================== */
export const getAnnouncements = async (req, res) => {
  try {

    const announcements =
      await Announcement.find()
        .sort({ createdAt: -1 });

    res.json(announcements);

  } catch (error) {
    console.error("GET ANNOUNCEMENTS ERROR:", error);

    res.status(500).json({
      message: "Error fetching announcements",
      error: error.message,
    });
  }
};

/* ===========================
   GET ANNOUNCEMENT BY ID
=========================== */
export const getAnnouncementById = async (req, res) => {
  try {

    const announcement =
      await Announcement.findById(
        req.params.id
      );

    if (!announcement) {
      return res.status(404).json({
        message: "Announcement not found",
      });
    }

    res.json(announcement);

  } catch (error) {
    console.error("GET ANNOUNCEMENT ERROR:", error);

    res.status(500).json({
      message: "Error fetching announcement",
      error: error.message,
    });
  }
};

/* ===========================
   UPDATE ANNOUNCEMENT
=========================== */
export const updateAnnouncement = async (req, res) => {
  try {

    const updatedAnnouncement =
      await Announcement.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedAnnouncement) {
      return res.status(404).json({
        message: "Announcement not found",
      });
    }

    res.json(updatedAnnouncement);

  } catch (error) {
    console.error("UPDATE ANNOUNCEMENT ERROR:", error);

    res.status(500).json({
      message: "Error updating announcement",
      error: error.message,
    });
  }
};

/* ===========================
   DELETE ANNOUNCEMENT
=========================== */
export const deleteAnnouncement = async (req, res) => {
  try {

    const deletedAnnouncement =
      await Announcement.findByIdAndDelete(
        req.params.id
      );

    if (!deletedAnnouncement) {
      return res.status(404).json({
        message: "Announcement not found",
      });
    }

    res.json({
      message:
        "Announcement deleted successfully",
    });

  } catch (error) {
    console.error("DELETE ANNOUNCEMENT ERROR:", error);

    res.status(500).json({
      message: "Error deleting announcement",
      error: error.message,
    });
  }
};

/* ===========================
   GET ANNOUNCEMENT COUNT
=========================== */
export const getAnnouncementCount = async (req, res) => {
  try {

    const count =
      await Announcement.countDocuments();

    res.json({ count });

  } catch (error) {
    console.error("COUNT ERROR:", error);

    res.status(500).json({
      message: "Error counting announcements",
      error: error.message,
    });
  }
};

/* ===========================
   GET ACTIVE ANNOUNCEMENTS
=========================== */
export const getActiveAnnouncements = async (req, res) => {
  try {
    const announcements = await Announcement.find({
      isActive: true,
    }).sort({ createdAt: -1 });

    res.json(announcements);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error fetching active announcements",
    });
  }
};