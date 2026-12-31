
const BusinessSettings = require("../models/BusinessSettings");

const DEFAULT_SETTINGS = {
  whatsappNumber: "919342827474",
  instagramUrl: "https://www.instagram.com/SPARKEY.LANE/",
};

// GET /api/settings
const getPublicSettings = async (req, res) => {
  try {
    const settings = await BusinessSettings.findOne({ key: "main" }).select(
      "whatsappNumber instagramUrl -_id"
    );

    return res.status(200).json({
      success: true,
      data: settings || DEFAULT_SETTINGS,
    });
  } catch (error) {
    console.error("Get public settings error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch business settings.",
    });
  }
};

module.exports = { getPublicSettings };
