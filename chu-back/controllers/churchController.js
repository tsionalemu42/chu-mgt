import Church from "../models/Church.js";

/* ===========================
   CREATE CHURCH
=========================== */
export const createChurch = async (req, res) => {
  try {

    const {
      churchName,
      motto,
      vision,
      mission,
      foundedYear,
      phone,
      email,
      website,
      address,
      city,
      country,
      serviceDays,
      facebook,
      telegram,
      youtube,
      logo,
      description,
    } = req.body;

    if (!churchName) {
      return res.status(400).json({
        message: "Church name is required",
      });
    }

    const church = await Church.create({
      churchName,
      motto,
      vision,
      mission,
      foundedYear,
      phone,
      email,
      website,
      address,
      city,
      country,
      serviceDays,
      facebook,
      telegram,
      youtube,
      logo,
      description,
    });

    res.status(201).json(church);

  } catch (error) {

    console.error("CREATE CHURCH ERROR:", error);

    res.status(500).json({
      message: "Error creating church",
      error: error.message,
    });
  }
};

/* ===========================
   GET ALL CHURCHES
=========================== */
export const getChurches = async (req, res) => {
  try {

    const churches = await Church.find().sort({
      createdAt: -1,
    });

    res.json(churches);

  } catch (error) {
    console.error("GET CHURCHES ERROR:", error);

    res.status(500).json({
      message: "Error fetching churches",
      error: error.message,
    });
  }
};

/* ===========================
   GET CHURCH BY ID
=========================== */
export const getChurchById = async (req, res) => {
  try {

    const church = await Church.findById(
      req.params.id
    );

    if (!church) {
      return res.status(404).json({
        message: "Church not found",
      });
    }

    res.json(church);

  } catch (error) {
    console.error("GET CHURCH ERROR:", error);

    res.status(500).json({
      message: "Error fetching church",
      error: error.message,
    });
  }
};

/* ===========================
   UPDATE CHURCH
=========================== */
export const updateChurch = async (req, res) => {
  try {

    const updatedChurch =
      await Church.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedChurch) {
      return res.status(404).json({
        message: "Church not found",
      });
    }

    res.json(updatedChurch);

  } catch (error) {
    console.error("UPDATE CHURCH ERROR:", error);

    res.status(500).json({
      message: "Error updating church",
      error: error.message,
    });
  }
};

/* ===========================
   DELETE CHURCH
=========================== */
export const deleteChurch = async (req, res) => {
  try {

    const deletedChurch =
      await Church.findByIdAndDelete(
        req.params.id
      );

    if (!deletedChurch) {
      return res.status(404).json({
        message: "Church not found",
      });
    }

    res.json({
      message:
        "Church deleted successfully",
    });

  } catch (error) {
    console.error("DELETE CHURCH ERROR:", error);

    res.status(500).json({
      message: "Error deleting church",
      error: error.message,
    });
  }
};

/* ===========================
   GET CHURCH COUNT
=========================== */
export const getChurchCount = async (req, res) => {
  try {

    const count =
      await Church.countDocuments();

    res.json({ count });

  } catch (error) {
    console.error("COUNT ERROR:", error);

    res.status(500).json({
      message: "Error counting churches",
      error: error.message,
    });
  }
};