
const express = require("express");
const router = express.Router();

const { protectAdmin } = require("../middleware/authMiddleware");
const validateOrigin = require("../middleware/validateOrigin");

const {
  getAdminCategories,
  createCategory,
  updateCategory,
  updateCategoryStatus,
} = require("../controllers/adminCategoryController");

// All routes require admin authentication.
router.use(protectAdmin);

// GET /api/admin/categories
router.get("/", getAdminCategories);

// POST /api/admin/categories
router.post("/", validateOrigin, createCategory);

// PUT /api/admin/categories/:id
router.put("/:id", validateOrigin, updateCategory);

// PATCH /api/admin/categories/:id/status
router.patch("/:id/status", validateOrigin, updateCategoryStatus);

module.exports = router;
