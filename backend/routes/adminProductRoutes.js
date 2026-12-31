
const express = require("express");
const router = express.Router();

const { protectAdmin } = require("../middleware/authMiddleware");
const {
  upload,
  validateImageContent,
} = require("../middleware/uploadMiddleware");

const {
  getAdminProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  updateProductStatus,
} = require("../controllers/adminProductController");

// All routes in this file require admin authentication.
router.use(protectAdmin);

// POST /api/admin/products
router.post(
  "/",
  upload.single("image"),
  validateImageContent,
  createProduct
);

// PUT /api/admin/products/:id
router.put(
  "/:id",
  upload.single("image"),
  validateImageContent,
  updateProduct
);

// PATCH /api/admin/products/:id/status
router.patch("/:id/status", updateProductStatus);

// DELETE /api/admin/products/:id
router.delete("/:id", deleteProduct);

// GET /api/admin/products
router.get("/", getAdminProducts);

module.exports = router;
