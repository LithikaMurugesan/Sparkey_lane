const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: [true, "Customer name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },

    // WhatsApp or phone number — stored as string to preserve leading zeros
    contactNumber: {
      type: String,
      trim: true,
      default: "",
      maxlength: [20, "Contact number cannot exceed 20 characters"],
    },

    message: {
      type: String,
      required: [true, "Message is required"],
      trim: true,
      maxlength: [2000, "Message cannot exceed 2000 characters"],
    },

    // Optional reference to the product the customer is asking about
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      default: null,
    },

    // Tracks where the enquiry is in the admin workflow
    status: {
      type: String,
      enum: {
        values: ["new", "read", "replied", "closed"],
        message: "Status must be one of: new, read, replied, closed",
      },
      default: "new",
    },
  },
  {
    timestamps: true, // createdAt = when enquiry was submitted
  }
);

module.exports = mongoose.model("Enquiry", enquirySchema);
