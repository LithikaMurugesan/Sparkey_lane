const mongoose = require("mongoose");
const Enquiry = require("../models/Enquiry");
const Product = require("../models/Product");

// POST /api/enquiries
// Accepts a customer enquiry and saves it to the database.
const createEnquiry = async (req, res) => {
  const { customerName, contactNumber, message, product } = req.body;

  // --- Manual field validation ---

  if (!customerName || !customerName.trim()) {
    return res.status(400).json({
      success: false,
      message: "Customer name is required",
    });
  }

  if (customerName.trim().length > 100) {
    return res.status(400).json({
      success: false,
      message: "Customer name cannot exceed 100 characters",
    });
  }

  if (!message || !message.trim()) {
    return res.status(400).json({
      success: false,
      message: "Message is required",
    });
  }

  if (message.trim().length > 2000) {
    return res.status(400).json({
      success: false,
      message: "Message cannot exceed 2000 characters",
    });
  }

  if (contactNumber && contactNumber.trim().length > 20) {
    return res.status(400).json({
      success: false,
      message: "Contact number cannot exceed 20 characters",
    });
  }

  // --- Optional product ID validation ---

  let resolvedProduct = null;

  if (product) {
    // Reject malformed ObjectIds before hitting the database
    if (!mongoose.Types.ObjectId.isValid(product)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    try {
      const foundProduct = await Product.findOne({
        _id: product,
        isActive: true,
      });

      if (!foundProduct) {
        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }

      resolvedProduct = foundProduct._id;
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to verify product",
        error: error.message,
      });
    }
  }

  // --- Save enquiry ---

  try {
    const enquiry = await Enquiry.create({
      customerName: customerName.trim(),
      contactNumber: contactNumber ? contactNumber.trim() : "",
      message: message.trim(),
      product: resolvedProduct,
      // status defaults to "new" via the schema
    });

    res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully",
      data: enquiry,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to submit enquiry",
      error: error.message,
    });
  }
};

module.exports = { createEnquiry };
