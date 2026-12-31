
const express = require("express");
const router = express.Router();

const { protectAdmin } = require("../middleware/authMiddleware");
const validateOrigin = require("../middleware/validateOrigin");

const {
  getAdminEnquiries,
  updateEnquiryStatus,
} = require("../controllers/adminEnquiryController");

// All routes require admin authentication.
router.use(protectAdmin);

// GET /api/admin/enquiries
router.get("/", getAdminEnquiries);

// PATCH /api/admin/enquiries/:id/status
router.patch(
  "/:id/status",
  validateOrigin,
  updateEnquiryStatus
);

module.exports = router;
