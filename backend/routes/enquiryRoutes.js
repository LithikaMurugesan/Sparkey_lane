const express = require("express");
const router = express.Router();

const { createEnquiry } = require("../controllers/enquiryController");
const { enquiryLimiter } = require("../middleware/rateLimiters");

// POST /api/enquiries
router.post("/", enquiryLimiter, createEnquiry);

module.exports = router;