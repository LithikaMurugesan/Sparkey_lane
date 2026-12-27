
const express = require("express");
const router = express.Router();

const { protectAdmin } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const {
      getAdminProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/adminProductController");

// All routes in this file require admin authentication.
router.use(protectAdmin);

// POST /api/admin/products
router.post("/", upload.single("image"), createProduct);

// PUT /api/admin/products/:id
router.put("/:id", upload.single("image"), updateProduct);

// DELETE /api/admin/products/:id
router.delete("/:id", deleteProduct);
router.get("/", getAdminProducts);
module.exports = router;
