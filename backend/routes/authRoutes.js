
const express = require("express");
const router = express.Router();

const { loginAdmin, logoutAdmin } = require("../controllers/authController");
const { protectAdmin } = require("../middleware/authMiddleware");

// POST /api/auth/login
router.post("/login", loginAdmin);

// GET /api/auth/me
// Returns the currently authenticated admin.
router.get("/me", protectAdmin, (req, res) => {
  res.status(200).json({
    success: true,
    data: req.admin,
  });
});

// POST /api/auth/logout
router.post("/logout", logoutAdmin);

module.exports = router;
