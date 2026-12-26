const express = require("express");
const router = express.Router();

const { loginAdmin, logoutAdmin } = require("../controllers/authController");

// POST /api/auth/login
router.post("/login", loginAdmin);

// POST /api/auth/logout
router.post("/logout", logoutAdmin);

module.exports = router;
