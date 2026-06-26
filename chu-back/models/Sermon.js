import mongoose from "mongoose";

const sermonSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    preacher: { type: String },
    scripture: { type: String },
    date: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Sermon", sermonSchema);
