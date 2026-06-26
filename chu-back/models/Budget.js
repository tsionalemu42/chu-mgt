import mongoose from "mongoose";

const budgetSchema = mongoose.Schema(
  {
    year: Number,
    category: String,
    allocatedAmount: Number
  },
  { timestamps: true }
);

export default mongoose.model("Budget", budgetSchema);
