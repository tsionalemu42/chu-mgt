import Finance from '../models/Finance.js';

/**
 * Create finance record
 */
export const createFinance = async (req, res) => {
  try {
    const finance = await Finance.create(req.body);
    res.status(201).json(finance);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * Get all finance records
 */
export const getAllFinances = async (req, res) => {
  try {
    const finances = await Finance.find();
    res.json(finances);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get single finance record
 */
export const getFinance = async (req, res) => {
  try {
    const finance = await Finance.findById(req.params.id);
    if (!finance) {
      return res.status(404).json({ message: 'Finance record not found' });
    }
    res.json(finance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update finance record
 */
export const updateFinance = async (req, res) => {
  try {
    const finance = await Finance.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(finance);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * Delete finance record
 */
export const deleteFinance = async (req, res) => {
  try {
    await Finance.findByIdAndDelete(req.params.id);
    res.json({ message: 'Finance record deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getFinanceSummary = async (req, res) => {
  try {
    const all = await Finance.find();

    console.log("Finance Data:", all); // ✅ moved inside

    let totalRevenue = 0;
    let totalExpense = 0;

    all.forEach((item) => {
      const amount = Number(item.amount) || 0;
      const type = item.type?.toLowerCase();

      if (type === "income") {
        totalRevenue += amount;
      }

      if (type === "expense") {
        totalExpense += amount;
      }
    });

    const balance = totalRevenue - totalExpense;

    return res.json({
      totalRevenue,
      totalExpense,
      balance,
    });

  } catch (error) {
    console.error("Finance Summary Error:", error);
    return res.status(500).json({ message: error.message });
  }
};

export const getMonthlyFinance = async (req, res) => {
  try {
    const data = await Finance.find();

    const monthlyMap = {};

    data.forEach((item) => {
      const date = new Date(item.date);
      const month = date.toLocaleString("default", { month: "short" });

      if (!monthlyMap[month]) {
        monthlyMap[month] = { month, revenue: 0, expense: 0 };
      }

      if (item.type === "income") {
        monthlyMap[month].revenue += item.amount;
      }

      if (item.type === "expense") {
        monthlyMap[month].expense += item.amount;
      }
    });

    const result = Object.values(monthlyMap);

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};