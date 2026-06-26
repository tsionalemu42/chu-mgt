import mongoose from "mongoose";

const fundraisingDonationSchema = new mongoose.Schema(
  {
    campaign: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FundraisingCampaign",
      required: true,
    },

    contributor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FundraisingContributor",
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    paymentMethod: {
      type: String,
      enum: ["Cash", "Bank", "Mobile", "Check"],
      default: "Cash",
    },

    donationDate: {
      type: Date,
      default: Date.now,
    },

    note: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "FundraisingDonation",
  fundraisingDonationSchema
);