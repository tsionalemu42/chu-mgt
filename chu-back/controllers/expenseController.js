import Finance from "../models/Finance.js";

/**
 * Create Expense
 */
export const createExpense = async (req, res) => {
  try {
    const { title, amount, description, date } = req.body;

    const expense = await Finance.create({
      title,
      amount,
      description,
      type: "expense", // ✅ IMPORTANT
      date,
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
/**
 * Get Expenses
 */
export const getExpenses = async (req, res) => {
  try {
    const expenses = await Finance.find({ type: "expense" }).sort({ createdAt: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update Expense
 */
export const updateExpense = async (req, res) => {
  try {
    const expense = await Finance.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Delete Expense
 */
export const deleteExpense = async (req, res) => {
  try {
    const expense = await Finance.findByIdAndDelete(req.params.id);

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json({ message: "Expense deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};