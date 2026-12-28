
const mongoose = require("mongoose");
const Category = require("../models/Category");
const Product = require("../models/Product");

// Convert a category name into a URL-friendly slug.
const generateSlug = (value) => {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
};

// GET /api/admin/categories
// Returns active and inactive categories.
const getAdminCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });

    return res.status(200).json({
      success: true,
      count: categories.length,
      data: categories,
    });
  } catch (error) {
    console.error("Get admin categories error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch categories.",
    });
  }
};

// POST /api/admin/categories
// Creates a new category.
const createCategory = async (req, res) => {
  try {
    const { name, slug, description = "" } = req.body || {};

    if (
      typeof name !== "string" ||
      typeof description !== "string" ||
      (slug !== undefined && typeof slug !== "string")
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid category details.",
      });
    }

    const trimmedName = name.trim();
    const trimmedDescription = description.trim();
    const generatedSlug = slug === undefined
      ? generateSlug(trimmedName)
      : slug.trim().toLowerCase();

    if (!trimmedName || !generatedSlug) {
      return res.status(400).json({
        success: false,
        message: "Category name and valid slug are required.",
      });
    }

    if (trimmedName.length > 100 || trimmedDescription.length > 500) {
      return res.status(400).json({
        success: false,
        message: "Category name or description exceeds the allowed length.",
      });
    }

    const existingCategory = await Category.findOne({
      $or: [
        { name: trimmedName },
        { slug: generatedSlug },
      ],
    });

    if (existingCategory) {
      return res.status(409).json({
        success: false,
        message: "A category with this name or slug already exists.",
      });
    }

    const category = await Category.create({
      name: trimmedName,
      slug: generatedSlug,
      description: trimmedDescription,
      isActive: true,
    });

    return res.status(201).json({
      success: true,
      message: "Category created successfully.",
      data: category,
    });
  } catch (error) {
    console.error("Create category error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A category with this name or slug already exists.",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Category validation failed.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create category.",
    });
  }
};


// PUT /api/admin/categories/:id
// Updates category details and synchronizes associated products.
const updateCategory = async (req, res) => {
  let oldIdentity = null;
  let newIdentity = null;
  let productsUpdated = false;

  try {
    const { id } = req.params;
    const { name, slug, description } = req.body || {};

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID.",
      });
    }

    if (
      name === undefined &&
      slug === undefined &&
      description === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one field to update.",
      });
    }

    if (
      (name !== undefined && typeof name !== "string") ||
      (slug !== undefined && typeof slug !== "string") ||
      (description !== undefined && typeof description !== "string")
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid category details.",
      });
    }

    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    const oldName = category.name;
    const oldSlug = category.slug;
    const oldDescription = category.description;

    const newName = name !== undefined ? name.trim() : oldName;

    const newSlug =
      slug !== undefined
        ? slug.trim().toLowerCase()
        : name !== undefined
          ? generateSlug(newName)
          : oldSlug;

    const newDescription =
      description !== undefined
        ? description.trim()
        : oldDescription;

    if (
      !newName ||
      !newSlug ||
      newName.length > 100 ||
      newDescription.length > 500
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid category name, slug or description.",
      });
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(newSlug)) {
      return res.status(400).json({
        success: false,
        message: "Slug may only contain lowercase letters, numbers and hyphens.",
      });
    }

    const duplicate = await Category.findOne({
      _id: { $ne: id },
      $or: [{ name: newName }, { slug: newSlug }],
    });

    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: "Another category already uses this name or slug.",
      });
    }

    const identityChanged =
      oldName !== newName || oldSlug !== newSlug;

    oldIdentity = { name: oldName, slug: oldSlug };
    newIdentity = { name: newName, slug: newSlug };

    // Update associated products before saving the category.
    if (identityChanged) {
      const result = await Product.updateMany(
        {
          category: oldName,
          collectionSlug: oldSlug,
        },
        {
          $set: {
            category: newName,
            collectionSlug: newSlug,
          },
        }
      );

      productsUpdated = result.modifiedCount > 0;
    }

    category.name = newName;
    category.slug = newSlug;
    category.description = newDescription;

    await category.save();

    return res.status(200).json({
      success: true,
      message: "Category updated successfully.",
      data: category,
    });
  } catch (error) {
    console.error("Update category error:", error);

    // Compensate if products were changed but category saving failed.
    if (productsUpdated && oldIdentity && newIdentity) {
      try {
        await Product.updateMany(
          {
            category: newIdentity.name,
            collectionSlug: newIdentity.slug,
          },
          {
            $set: {
              category: oldIdentity.name,
              collectionSlug: oldIdentity.slug,
            },
          }
        );
      } catch (rollbackError) {
        console.error("Product rollback failed:", rollbackError);
      }
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A category with this name or slug already exists.",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Category validation failed.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update category.",
    });
  }
};


// PATCH /api/admin/categories/:id/status
// Activates or deactivates a category.
const updateCategoryStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body || {};

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID.",
      });
    }

    if (typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isActive must be true or false.",
      });
    }

    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    if (category.isActive === isActive) {
      return res.status(400).json({
        success: false,
        message: `Category is already ${isActive ? "active" : "inactive"}.`,
      });
    }

    if (!isActive) {
      const activeProducts = await Product.countDocuments({
        category: category.name,
        collectionSlug: category.slug,
        isActive: true,
      });

      if (activeProducts > 0) {
        return res.status(409).json({
          success: false,
          message:
            "Deactivate or reassign the active products before deactivating this category.",
          activeProductCount: activeProducts,
        });
      }
    }

    category.isActive = isActive;
    await category.save();

    return res.status(200).json({
      success: true,
      message: `Category ${isActive ? "activated" : "deactivated"} successfully.`,
      data: category,
    });
  } catch (error) {
    console.error("Update category status error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update category status.",
    });
  }
};


module.exports = {
  getAdminCategories,
  createCategory,
  updateCategory,
  updateCategoryStatus,
};
