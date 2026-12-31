
const express = require("express");
const router = express.Router();

const { protectAdmin } = require("../middleware/authMiddleware");
const validateOrigin = require("../middleware/validateOrigin");

const {
  getAdminSettings,
  updateAdminSettings,
} = require("../controllers/adminSettingsController");

router.use(protectAdmin);

// GET /api/admin/settings
router.get("/", getAdminSettings);

// PUT /api/admin/settings
router.put("/", validateOrigin, updateAdminSettings);

module.exports = router;
