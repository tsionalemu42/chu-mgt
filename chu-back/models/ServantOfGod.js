import mongoose from "mongoose";

const servantSchema = new mongoose.Schema(
  {
    member: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Member",
      required: true,
    },

    servantType: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ServantType",
      required: true,
    },

    ministry: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ministry",
    },

    position: String,

    startDate: Date,

    responsibilities: String,

    ordained: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },

    serviceDays: [String],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Servant", servantSchema);