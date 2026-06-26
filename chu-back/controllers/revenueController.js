import Budget from "../models/Budget.js";

/**
 * Create Revenue
 */
import Finance from "../models/Finance.js";

export const createRevenue = async (req, res) => {
  try {
    const { title, amount, description, date } = req.body;

    const revenue = await Finance.create({
      title,
      amount,
      description,
      type: "income", // ✅ IMPORTANT
      date,
    });

    res.status(201).json(revenue);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get Revenues
 */
export const getRevenues = async (req, res) => {
  try {
    const revenues = await Finance.find({ type: "income" }).sort({ createdAt: -1 });
    res.json(revenues);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update Revenue
 */
export const updateRevenue = async (req, res) => {
  try {
    const revenue = await Finance.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!revenue) {
      return res.status(404).json({ message: "Revenue not found" });
    }

    res.json(revenue);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Delete Revenue
 */
export const deleteRevenue = async (req, res) => {
  try {
    const revenue = await Finance.findByIdAndDelete(req.params.id);

    if (!revenue) {
      return res.status(404).json({ message: "Revenue not found" });
    }

    res.json({ message: "Revenue deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};