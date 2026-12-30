
const mongoose = require("mongoose");

const settingsSchema = new mongoose.Schema(
  {
    storeName: {
      type: String,
      required: true,
      default: "StockPilot",
    },
    email: {
      type: String,
      required: true,
      default: "admin@stockpilot.com",
    },
    currency: {
      type: String,
      enum: ["INR (₹)", "USD ($)", "EUR (€)"],
      default: "INR (₹)",
    },
    lowStockLimit: {
      type: Number,
      default: 5,
      min: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Settings", settingsSchema);
