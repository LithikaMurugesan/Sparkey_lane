
const mongoose = require("mongoose");

const businessSettingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "main",
      unique: true,
      immutable: true,
    },
    whatsappNumber: {
      type: String,
      required: true,
      trim: true,
      maxlength: 20,
      default: "919342827474",
    },
    instagramUrl: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
      default: "https://www.instagram.com/SPARKEY.LANE/",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "BusinessSettings",
  businessSettingsSchema
);
