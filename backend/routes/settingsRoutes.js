
const express = require("express");
const router = express.Router();

const { getPublicSettings } = require("../controllers/settingsController");

// Public route - no admin authentication required.
router.get("/", getPublicSettings);

module.exports = router;
