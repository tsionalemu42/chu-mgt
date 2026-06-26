import mongoose from "mongoose";

const ministrySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    leader: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Member",
    },
    description: { type: String },
        // ✅ LEADER FROM MEMBERS TABLE
  
  },
  { timestamps: true }
);

export default mongoose.model("Ministry", ministrySchema);
