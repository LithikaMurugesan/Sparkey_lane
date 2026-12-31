
const express = require("express");
const router = express.Router();

const { protectAdmin } = require("../middleware/authMiddleware");
const {
  upload,
  validateImageContent,
} = require("../middleware/uploadMiddleware");

const validateOrigin = require("../middleware/validateOrigin");

const {
  getAdminProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  updateProductStatus,
} = require("../controllers/adminProductController");

// All routes require admin authentication.
router.use(protectAdmin);

// POST /api/admin/products
router.post(
  "/",
  validateOrigin,
  upload.single("image"),
  validateImageContent,
  createProduct
);

// PUT /api/admin/products/:id
router.put(
  "/:id",
  validateOrigin,
  upload.single("image"),
  validateImageContent,
  updateProduct
);

// PATCH /api/admin/products/:id/status
router.patch(
  "/:id/status",
  validateOrigin,
  updateProductStatus
);

// DELETE /api/admin/products/:id
router.delete(
  "/:id",
  validateOrigin,
  deleteProduct
);

// GET /api/admin/products
router.get("/", getAdminProducts);

module.exports = router;
