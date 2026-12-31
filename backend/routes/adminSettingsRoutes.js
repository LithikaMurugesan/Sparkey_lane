
const express = require("express");
const router = express.Router();

const { protectAdmin } = require("../middleware/authMiddleware");

const {
  getAdminSettings,
  updateAdminSettings,
} = require("../controllers/adminSettingsController");

router.use(protectAdmin);

router.get("/", getAdminSettings);
router.put("/", updateAdminSettings);

module.exports = router;
