const mongoose = require("mongoose");

const volunteerSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    availability: {
      type: String,
      required: true,
      enum: ["Weekdays", "Weekends", "Evenings", "Flexible"],
    },
    skills: {
      type: String,
      required: true,
      trim: true,
    },
    interestArea: {
      type: String,
      required: true,
      enum: ["Education", "Health", "Environment", "Events", "Community Support"],
    },
    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
    notes: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Volunteer", volunteerSchema);
