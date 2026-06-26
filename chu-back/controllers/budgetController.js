

/**
 * Create Budget
 */
import Budget from "../models/Budget.js";

export const createBudget = async (req, res) => {
  try {
    const { year, category, allocatedAmount } = req.body;

    if (!year || !category || !allocatedAmount) {
      return res.status(400).json({
        message: "Year, Category and Amount are required",
      });
    }

    const budget = await Budget.create({
      year,
      category,
      allocatedAmount: Number(allocatedAmount),
    });

    res.status(201).json(budget);
  } catch (error) {
    console.error("Budget Error:", error);
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get All Budgets
 */
export const getBudgets = async (req, res) => {
  try {
    const budgets = await Budget.find().sort({ createdAt: -1 });
    res.json(budgets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
/**
 * Update Budget
 */
export const updateBudget = async (req, res) => {
  try {
    const budget = await Budget.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!budget) {
      return res.status(404).json({ message: "Budget not found" });
    }

    res.json(budget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Delete Budget
 */
export const deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findByIdAndDelete(req.params.id);

    if (!budget) {
      return res.status(404).json({ message: "Budget not found" });
    }

    res.json({ message: "Budget deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};