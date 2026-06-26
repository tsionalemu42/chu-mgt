import mongoose from "mongoose";

const financeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },

    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [0, "Amount must be positive"],
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    type: {
      type: String,
      enum: ["income", "expense"], // ✅ only these two
      required: true,
    },

    date: {
      type: Date,
      default: Date.now,
    },

    // Optional future improvement
    category: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Finance", financeSchema);