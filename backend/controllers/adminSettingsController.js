
const BusinessSettings = require("../models/BusinessSettings");

const DEFAULT_SETTINGS = {
  whatsappNumber: "919342827474",
  instagramUrl: "https://www.instagram.com/SPARKEY.LANE/",
};

// GET /api/admin/settings
const getAdminSettings = async (req, res) => {
  try {
    let settings = await BusinessSettings.findOne({ key: "main" });

    if (!settings) {
      settings = await BusinessSettings.create({
        key: "main",
        ...DEFAULT_SETTINGS,
      });
    }

    return res.status(200).json({
      success: true,
      data: settings,
    });
  } catch (error) {
    console.error("Get settings error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch business settings.",
    });
  }
};

// PUT /api/admin/settings
const updateAdminSettings = async (req, res) => {
  try {
    const { whatsappNumber, instagramUrl } = req.body;

    if (
      typeof whatsappNumber !== "string" ||
      !/^\d{10,15}$/.test(whatsappNumber.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid WhatsApp number with country code.",
      });
    }

    if (typeof instagramUrl !== "string") {
      return res.status(400).json({
        success: false,
        message: "Instagram URL is required.",
      });
    }

    let parsedUrl;

    try {
      parsedUrl = new URL(instagramUrl.trim());
    } catch {
      return res.status(400).json({
        success: false,
        message: "Enter a valid Instagram URL.",
      });
    }

    if (
      parsedUrl.protocol !== "https:" ||
      !["instagram.com", "www.instagram.com"].includes(parsedUrl.hostname)
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid Instagram profile URL.",
      });
    }

    const settings = await BusinessSettings.findOneAndUpdate(
      { key: "main" },
      {
        $set: {
          whatsappNumber: whatsappNumber.trim(),
          instagramUrl: parsedUrl.toString(),
        },
        $setOnInsert: { key: "main" },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Business settings updated successfully.",
      data: settings,
    });
  } catch (error) {
    console.error("Update settings error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update business settings.",
    });
  }
};

module.exports = {
  getAdminSettings,
  updateAdminSettings,
};
