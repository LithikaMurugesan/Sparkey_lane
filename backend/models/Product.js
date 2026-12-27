const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      maxlength: [200, "Product name cannot exceed 200 characters"],
    },

    // Display category label, e.g. "Hair Accessories"
    category: {
      type: String,
      required: [true, "Product category is required"],
      trim: true,
      maxlength: [100, "Category cannot exceed 100 characters"],
    },

    // URL slug that maps to a collection page, e.g. "hair-accessories"
        // URL slug that maps to a collection page, e.g. "hair-accessories"
    collectionSlug: {
      type: String,
      required: [true, "Product collection slug is required"],
      trim: true,
      lowercase: true,
      maxlength: [100, "Collection slug cannot exceed 100 characters"],
    },

    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },

    // Public URL of the product image (local path or Cloudinary URL)
    imageUrl: {
      type: String,
      trim: true,
      default: "",
    },

    // Cloudinary public_id — used to replace or delete the image later
    imagePublicId: {
      type: String,
      trim: true,
      default: "",
    },

    // Whether the product can be customised by the customer
    customizable: {
      type: Boolean,
      default: false,
    },

    // Controls whether the product appears on the public site
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
  }
);

module.exports = mongoose.model("Product", productSchema);
