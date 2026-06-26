import Finance from "../models/Finance.js";

// CREATE REVENUE
export const createRevenue = async (req, res) => {
  try {
    const { title, amount, description, date, category } = req.body;

    if (!title || !amount) {
      return res.status(400).json({ message: "Title and Amount are required" });
    }

    const revenue = await Finance.create({
      title,
      amount: Number(amount),
      description,
      category,
      type: "income", // ✅ FIXED
      date,
    });

    res.status(201).json(revenue);
  } catch (error) {
    console.error("Create Revenue Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// GET ALL REVENUE
export const getRevenues = async (req, res) => {
  try {
    const revenues = await Finance.find({ type: "income" }).sort({ date: -1 });
    res.json(revenues);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE REVENUE
export const updateRevenue = async (req, res) => {
  try {
    const revenue = await Finance.findByIdAndUpdate(
      req.params.id,
      { ...req.body, type: "income" }, // enforce type
      { new: true }
    );

    res.json(revenue);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE REVENUE
export const deleteRevenue = async (req, res) => {
  try {
    await Finance.findByIdAndDelete(req.params.id);
    res.json({ message: "Revenue deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};