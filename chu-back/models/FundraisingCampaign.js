import mongoose from "mongoose";

const fundraisingCampaignSchema = new mongoose.Schema(
  {
    fundraising: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Fundraising",
    },
    
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
    },

    targetAmount: {
      type: Number,
      default: 0,
    },

    currentAmount: {
      type: Number,
      default: 0,
    },

    startDate: {
      type: Date,
    },

    endDate: {
      type: Date,
    },

    status: {
      type: String,
      enum: ["Active", "Completed", "Pending"],
      default: "Active",
    },

    // ministry relation
    ministry: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ministry",
    },

    // member relation
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Member",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "FundraisingCampaign",
  fundraisingCampaignSchema
);