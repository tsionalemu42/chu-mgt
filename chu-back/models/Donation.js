import mongoose from "mongoose";

const donationSchema = mongoose.Schema(
  {
    donorName: String,
    amount: { type: Number, required: true },
    method: { type: String, enum: ["cash", "bank", "online"] },
    purpose: String,
    date: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export default mongoose.model("Donation", donationSchema);
