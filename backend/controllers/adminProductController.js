
const mongoose = require("mongoose");
const Product = require("../models/Product");
const Category = require("../models/Category");
const { uploadImage, deleteImage } = require("../services/imageService");

// POST /api/admin/products
const createProduct = async (req, res) => {
  let uploadedImage = null;

  try {
    const {
      name,
      category,
      description = "",
      customizable = "false",
    } = req.body || {};

    // Validate input types.
    if (
      typeof name !== "string" ||
      typeof category !== "string" ||
      typeof description !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid product details.",
      });
    }

    const trimmedName = name.trim();
    const trimmedCategory = category.trim();
    const trimmedDescription = description.trim();

    // Validate required fields.
    if (!trimmedName || !trimmedCategory) {
      return res.status(400).json({
        success: false,
        message: "Product name and category are required.",
      });
    }

    // Validate field lengths.
    if (
      trimmedName.length > 200 ||
      trimmedDescription.length > 1000
    ) {
      return res.status(400).json({
        success: false,
        message: "Product name or description exceeds the allowed length.",
      });
    }

    // Validate customizable.
    let isCustomizable;

    if (customizable === true || customizable === "true") {
      isCustomizable = true;
    } else if (customizable === false || customizable === "false") {
      isCustomizable = false;
    } else {
      return res.status(400).json({
        success: false,
        message: "Customizable must be true or false.",
      });
    }

    // Validate uploaded image.
    if (!req.file || !Buffer.isBuffer(req.file.buffer)) {
      return res.status(400).json({
        success: false,
        message: "A valid product image is required.",
      });
    }

    // Find an active category.
    const existingCategory = await Category.findOne({
      isActive: true,
      $or: [
        { name: trimmedCategory },
        { slug: trimmedCategory.toLowerCase() },
      ],
    });

    if (!existingCategory) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid active category.",
      });
    }

    // Upload image to Cloudinary.
    uploadedImage = await uploadImage(req.file.buffer);

    // Save product in MongoDB.
    const product = await Product.create({
      name: trimmedName,
      category: existingCategory.name,
      collectionSlug: existingCategory.slug,
      description: trimmedDescription,
      imageUrl: uploadedImage.imageUrl,
      imagePublicId: uploadedImage.imagePublicId,
      customizable: isCustomizable,
      isActive: true,
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully.",
      data: product,
    });
  } catch (error) {
    // Clean up uploaded image if saving fails.
    if (uploadedImage?.imagePublicId) {
      try {
        await deleteImage(uploadedImage.imagePublicId);
      } catch (cleanupError) {
        console.error("Cloudinary cleanup failed:", cleanupError);
      }
    }

    console.error("Create product error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Product validation failed.",
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A product with this information already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create product.",
    });
  }
};

// PUT /api/admin/products/:id
const updateProduct = async (req, res) => {
  let uploadedImage = null;

  try {
    const { id } = req.params;

    // Validate product ID.
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID.",
      });
    }

    // Find existing product.
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    // Read update fields.
    const {
      name,
      category,
      description,
      customizable,
    } = req.body || {};

    // Check whether at least one update was provided.
    if (
      name === undefined &&
      category === undefined &&
      description === undefined &&
      customizable === undefined &&
      !req.file
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one field or a new image to update.",
      });
    }

    // Validate input types.
    if (
      (name !== undefined && typeof name !== "string") ||
      (category !== undefined && typeof category !== "string") ||
      (description !== undefined && typeof description !== "string")
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid product details.",
      });
    }

    // Validate and update name.
    if (name !== undefined) {
      const trimmedName = name.trim();

      if (!trimmedName || trimmedName.length > 200) {
        return res.status(400).json({
          success: false,
          message: "Product name must contain 1 and 200 characters.",
        });
      }

      product.name = trimmedName;
    }

    // Validate and update category.
    if (category !== undefined) {
      const trimmedCategory = category.trim();

      if (!trimmedCategory) {
        return res.status(400).json({
          success: false,
          message: "Category cannot be empty.",
        });
      }

      const existingCategory = await Category.findOne({
        isActive: true,
        $or: [
          { name: trimmedCategory },
          { slug: trimmedCategory.toLowerCase() },
        ],
      });

      if (!existingCategory) {
        return res.status(400).json({
          success: false,
          message: "Please select a valid active category.",
        });
      }

      product.category = existingCategory.name;
      product.collectionSlug = existingCategory.slug;
    }

    // Validate and update description.
    if (description !== undefined) {
      const trimmedDescription = description.trim();

      if (trimmedDescription.length > 1000) {
        return res.status(400).json({
          success: false,
          message: "Description cannot exceed 1000 characters.",
        });
      }

      product.description = trimmedDescription;
    }

    // Validate and update customizable.
    if (customizable !== undefined) {
      if (
        customizable === true ||
        customizable === "true"
      ) {
        product.customizable = true;
      } else if (
        customizable === false ||
        customizable === "false"
      ) {
        product.customizable = false;
      } else {
        return res.status(400).json({
          success: false,
          message: "Customizable must be true or false.",
        });
      }
    }

    // Save the old image ID for later cleanup.
    const oldImagePublicId = product.imagePublicId;

    // Replace image only if a new image is provided.
    if (req.file) {
      if (!Buffer.isBuffer(req.file.buffer)) {
        return res.status(400).json({
          success: false,
          message: "Invalid product image.",
        });
      }

      uploadedImage = await uploadImage(req.file.buffer);

      product.imageUrl = uploadedImage.imageUrl;
      product.imagePublicId = uploadedImage.imagePublicId;
    }

    // Save updated product in MongoDB.
    await product.save();

    // Delete old image only after successful database save.
    if (
      uploadedImage &&
      oldImagePublicId &&
      oldImagePublicId !== uploadedImage.imagePublicId
    ) {
      try {
        await deleteImage(oldImagePublicId);
      } catch (cleanupError) {
        console.error(
          "Old Cloudinary image cleanup failed:",
          cleanupError
        );
      }
    }

    return res.status(200).json({
      success: true,
      message: "Product updated successfully.",
      data: product,
    });
  } catch (error) {
    // Clean up new image if the update fails.
    if (uploadedImage?.imagePublicId) {
      try {
        await deleteImage(uploadedImage.imagePublicId);
      } catch (cleanupError) {
        console.error(
          "New Cloudinary image cleanup failed:",
          cleanupError
        );
      }
    }

    console.error("Update product error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Product validation failed.",
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A product with this information already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update product.",
    });
  }
};

// DELETE /api/admin/products/:id
// Soft-deletes a product by setting isActive to false.
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID.",
      });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    if (!product.isActive) {
      return res.status(400).json({
        success: false,
        message: "Product is already inactive.",
      });
    }

    product.isActive = false;
    await product.save();

    return res.status(200).json({
      success: true,
      message: "Product deactivated successfully.",
      data: {
        id: product._id,
        name: product.name,
        isActive: product.isActive,
      },
    });
  } catch (error) {
    console.error("Delete product error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to deactivate product.",
    });
  }
};
// GET /api/admin/products
// Returns all products, including inactive products, for admin management.
const getAdminProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    console.error("Get admin products error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch products.",
    });
  }
};

// PATCH /api/admin/products/:id/status
// Activates or deactivates a product.
const updateProductStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body || {};

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID.",
      });
    }

    if (typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isActive must be true or false.",
      });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    if (product.isActive === isActive) {
      return res.status(400).json({
        success: false,
        message: `Product is already ${isActive ? "active" : "inactive"}.`,
      });
    }

    product.isActive = isActive;
    await product.save();

    return res.status(200).json({
      success: true,
      message: `Product ${isActive ? "activated" : "deactivated"} successfully.`,
      data: {
        id: product._id,
        name: product.name,
        isActive: product.isActive,
      },
    });
  } catch (error) {
    console.error("Update product status error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update product status.",
    });
  }
};


module.exports = {
  getAdminProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  updateProductStatus,
};
