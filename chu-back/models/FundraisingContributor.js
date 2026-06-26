import mongoose from "mongoose";

const fundraisingContributorSchema = new mongoose.Schema(
  {
    contributorType: {
      type: String,
      enum: ["Member", "External"],
      default: "External",
    },

    member: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Member",
      default: null,
    },

    fullName: {
      type: String,
      required: true,
    },

    phone: String,
    email: String,
    address: String,

    organizationName: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "FundraisingContributor",
  fundraisingContributorSchema
);