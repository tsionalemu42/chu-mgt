import mongoose from "mongoose";

const fundraisingSnapshotSchema = new mongoose.Schema(
  {
    month: String,
    year: Number,

    totalRaised: {
      type: Number,
      default: 0,
    },

    totalDonations: {
      type: Number,
      default: 0,
    },

    totalCampaigns: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "FundraisingSnapshot",
  fundraisingSnapshotSchema
);