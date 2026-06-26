import Finance from "../models/Finance.js";

// CREATE EXPENSE
export const createExpense = async (req, res) => {
  try {
    const { title, amount, description, date, category } = req.body;

    if (!title || !amount) {
      return res.status(400).json({ message: "Title and Amount are required" });
    }

    const expense = await Finance.create({
      title,
      amount: Number(amount),
      description,
      category,
      type: "expense", // ✅ FIXED
      date,
    });

    res.status(201).json(expense);
  } catch (error) {
    console.error("Create Expense Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// GET ALL EXPENSES
export const getExpenses = async (req, res) => {
  try {
    const expenses = await Finance.find({ type: "expense" }).sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE EXPENSE
export const updateExpense = async (req, res) => {
  try {
    const expense = await Finance.findByIdAndUpdate(
      req.params.id,
      { ...req.body, type: "expense" },
      { new: true }
    );

    res.json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE EXPENSE
export const deleteExpense = async (req, res) => {
  try {
    await Finance.findByIdAndDelete(req.params.id);
    res.json({ message: "Expense deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};