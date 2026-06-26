import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    details: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Report", reportSchema);
