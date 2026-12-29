const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    reportType: {
      type: String,
      enum: ["Lost", "Found"],
      required: true,
    },
    category: {
      type: String,
      enum: ["Electronics", "ID Card", "Books", "Bags", "Accessories", "Other"],
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    reportDate: {
      type: Date,
      required: true,
    },
    studentName: {
      type: String,
      required: true,
    },
    rollNumber: {
      type: String,
      required: true,
    },
    contactEmail: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["Open", "Claimed", "Returned"],
      default: "Open",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Item", itemSchema);
