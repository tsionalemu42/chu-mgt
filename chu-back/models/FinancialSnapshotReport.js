import mongoose from "mongoose";

const financialSnapshotSchema = mongoose.Schema(
  {
    month: String,
    totalRevenue: Number,
    totalExpense: Number,
    netBalance: Number
  },
  { timestamps: true }
);

export default mongoose.model("FinancialSnapshotReport", financialSnapshotSchema);
