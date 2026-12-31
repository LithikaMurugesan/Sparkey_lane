
const mongoose = require("mongoose");
const Enquiry = require("../models/Enquiry");

// GET /api/admin/enquiries
// Fetch all customer enquiries for the admin dashboard.
const getAdminEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find()
      .populate("product", "name imageUrl")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: enquiries.length,
      data: enquiries,
    });
  } catch (error) {
    console.error("Get admin enquiries error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch enquiries.",
    });
  }
};

// PATCH /api/admin/enquiries/:id/status
// Update the status of a customer enquiry.
const updateEnquiryStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry ID.",
      });
    }

    const allowedStatuses = ["new", "read", "replied", "closed"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry status.",
      });
    }

    const enquiry = await Enquiry.findById(id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found.",
      });
    }

    if (enquiry.status === status) {
      return res.status(400).json({
        success: false,
        message: "Enquiry already has this status.",
      });
    }

    enquiry.status = status;
    await enquiry.save();

    res.status(200).json({
      success: true,
      message: "Enquiry status updated successfully.",
      data: enquiry,
    });
  } catch (error) {
    console.error("Update enquiry status error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to update enquiry status.",
    });
  }
};

module.exports = {
  getAdminEnquiries,
  updateEnquiryStatus,
};
