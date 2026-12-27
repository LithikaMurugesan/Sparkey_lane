const mongoose = require("mongoose");
const Category = require("../models/Category");

// GET /api/categories
// Returns all active categories, sorted alphabetically by name.
const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true }).sort({
      name: 1,
    });

    res.status(200).json({
      success: true,
      count: categories.length,
      data: categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch categories",
      error: error.message,
    });
  }
};

// GET /api/categories/:id
// Returns a single active category by its MongoDB ObjectId.
const getCategoryById = async (req, res) => {
  const { id } = req.params;

  // Reject malformed IDs before hitting the database
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid category ID",
    });
  }

  try {
    const category = await Category.findOne({ _id: id, isActive: true });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    res.status(200).json({
      success: true,
      data: category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch category",
      error: error.message,
    });
  }
};

module.exports = { getAllCategories, getCategoryById };
