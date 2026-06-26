import mongoose from "mongoose";

const churchSchema = new mongoose.Schema(
  {
    churchName: {
      type: String,
      required: true,
    },

    motto: String,

    vision: String,

    mission: String,

    foundedYear: Number,

    phone: String,

    email: String,

    website: String,

    address: String,

    city: String,

    country: String,

    serviceDays: [String],

    facebook: String,

    telegram: String,

    youtube: String,

    logo: String,

    description: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Church", churchSchema);