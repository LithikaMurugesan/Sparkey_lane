const Admin = require("../models/Admin");

// POST /api/auth/login
// Validates admin credentials and returns a success response.
// JWT generation will be added in Phase 4B.2 Part 2.
const loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  // --- Input validation ---

  if (!email || !email.trim()) {
    return res.status(400).json({
      success: false,
      message: "Email is required",
    });
  }

  if (!password) {
    return res.status(400).json({
      success: false,
      message: "Password is required",
    });
  }

  // --- Credential verification ---

  try {
    const normalizedEmail = email.trim().toLowerCase();

    // password is select:false on the schema — must opt in explicitly
    const admin = await Admin.findOne({ email: normalizedEmail }).select(
      "+password"
    );

    // Use the same generic message whether the email is unknown or the
    // password is wrong — this prevents user enumeration attacks
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const isMatch = await admin.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // --- Success ---
    // Return only safe, non-sensitive fields.
    // Password and hash are never included in the response.

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        id: admin._id,
        username: admin.username,
        email: admin.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Login failed due to a server error",
      error: error.message,
    });
  }
};

module.exports = { loginAdmin };
