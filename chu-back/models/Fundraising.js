import mongoose from "mongoose";

const fundraisingSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },

    description: String,

    status: {
      type: String,
      enum: [  "Active","Completed","Inactive","Cancelled"],
      default: "Active",
    },
      // RELATED MINISTRY
    ministry: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ministry",
    },

    // RELATED MEMBERS
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Member",
      },
    ],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Fundraising", fundraisingSchema);