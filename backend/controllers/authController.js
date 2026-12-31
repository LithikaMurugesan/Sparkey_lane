const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

// POST /api/auth/login
// Validates admin credentials, issues a JWT in an HTTP-only cookie.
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

  // --- Guard: JWT_SECRET must be configured ---
  // Never fall back to a hardcoded string — fail loudly instead.

  if (!process.env.JWT_SECRET) {
    return res.status(500).json({
      success: false,
      message: "Server configuration error",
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

    // --- Generate JWT ---

    const expiresIn = process.env.JWT_EXPIRES_IN || "7d";

    const token = jwt.sign(
     { sub: admin._id.toString() },
      process.env.JWT_SECRET,
      { expiresIn }
    );

    // --- Set HTTP-only cookie ---
    // The token is never sent in the JSON body — only via Set-Cookie.
    // secure:true in production ensures the cookie travels over HTTPS only.

    const isProduction = process.env.NODE_ENV === "production";

    // maxAge in milliseconds — parse the expiresIn value to keep them in sync.
    // Default: 7 days expressed in ms.
    const maxAgeMs = parseExpiry(expiresIn);

    res.cookie("adminToken", token, {
      httpOnly: true,
      secure: isProduction,
sameSite: isProduction ? "none" : "lax",      maxAge: maxAgeMs,
    });

    // --- Success response ---
    // Only safe, non-sensitive fields are returned.
    // The JWT is in the cookie, not in the JSON body.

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
    console.error("[loginAdmin] Unexpected error:", error);
    res.status(500).json({
      success: false,
      message: "Login failed due to a server error",
    });
  }
};

// ---------------------------------------------------------------------------
// Helper — converts a JWT expiry string (e.g. "7d", "24h", "60m") to
// milliseconds for the cookie maxAge option.
// Falls back to 7 days for any unrecognised format.
// ---------------------------------------------------------------------------
function parseExpiry(expiry) {
  const units = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  };

  const match = String(expiry).trim().match(/^([1-9]\d*)([smhd])$/);

  if (!match) {
    throw new Error("Invalid JWT_EXPIRES_IN configuration");
  }

  const amount = Number(match[1]);
  const maxAgeMs = amount * units[match[2]];

  if (!Number.isSafeInteger(maxAgeMs)) {
    throw new Error("JWT_EXPIRES_IN value is too large");
  }

  return maxAgeMs;
}

// POST /api/auth/logout
// Clears the adminToken cookie and ends the session.
// No authentication required — works even if the cookie is already absent.
const logoutAdmin = (req, res) => {
  const isProduction = process.env.NODE_ENV === "production";

  // Clearing a cookie requires the same options that were used to set it
  // (httpOnly, secure, sameSite, path) so the browser removes it correctly.
  res.clearCookie("adminToken", {
    httpOnly: true,
    secure: isProduction,
sameSite: isProduction ? "none" : "lax",    path: "/",
  });

  res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};

module.exports = { loginAdmin, logoutAdmin };
