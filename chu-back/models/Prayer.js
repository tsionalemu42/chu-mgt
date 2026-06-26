import mongoose from "mongoose";

const prayerSchema = new mongoose.Schema(
  {
    request: { type: String, required: true },
    requestedBy: { type: String },
    status: { type: String, default: "Pending" },
  },
  { timestamps: true }
);

export default mongoose.model("Prayer", prayerSchema);
