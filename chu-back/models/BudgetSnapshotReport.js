import mongoose from "mongoose";

const budgetSnapshotSchema = mongoose.Schema(
  {
    year: Number,
    totalBudget: Number,
    totalSpent: Number
  },
  { timestamps: true }
);

export default mongoose.model("BudgetSnapshotReport", budgetSnapshotSchema);
