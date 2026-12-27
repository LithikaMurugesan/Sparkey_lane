const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const Admin = require("../models/Admin");

// ---------------------------------------------------------------------------
// protectAdmin
//
// Express middleware that verifies the adminToken HTTP-only cookie and
// attaches the authenticated admin's safe fields to req.admin.
//
// Rejects with HTTP 401 for every failure case — missing token, invalid
// signature, expired token, malformed ID, or admin no longer in the database.
// A single generic message is used for all cases to avoid leaking information.
// ---------------------------------------------------------------------------
const protectAdmin = async (req, res, next) => {
  // --- 1. Extract the token from the Cookie header ---
  // cookie-parser is not installed, so we parse the raw header ourselves.
  // Format: "Cookie: name1=val1; name2=val2"

  const token = parseCookie(req.headers.cookie, "adminToken");

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Not authorised",
    });
  }

  // --- 2. Guard: JWT_SECRET must be configured ---

  if (!process.env.JWT_SECRET) {
    console.error("[protectAdmin] JWT_SECRET is not set");
    return res.status(500).json({
      success: false,
      message: "Server configuration error",
    });
  }

  // --- 3. Verify the token ---

  let payload;

  try {
payload = jwt.verify(token, process.env.JWT_SECRET, {
  algorithms: ["HS256"],
});  } catch (error) {
    // Covers JsonWebTokenError (bad signature), TokenExpiredError, etc.
    return res.status(401).json({
      success: false,
      message: "Not authorised",
    });
  }

  // --- 4. Validate the admin ID extracted from the sub claim ---

  const adminId = payload.sub;

  if (typeof adminId !== "string" || !adminId || !mongoose.Types.ObjectId.isValid(adminId)) {
    return res.status(401).json({
      success: false,
      message: "Not authorised",
    });
  }

  // --- 5. Confirm the admin still exists in the database ---
  // password is select:false — we do not select it here intentionally.

  try {
    const admin = await Admin.findById(adminId);

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Not authorised",
      });
    }

    // --- 6. Attach safe admin fields to the request ---
    // Only id, username and email — never the password hash.

    req.admin = {
      id: admin._id.toString(),
      username: admin.username,
      email: admin.email,
    };

    next();
  } catch (error) {
    console.error("[protectAdmin] Database error:", error);
    res.status(500).json({
      success: false,
      message: "Authentication check failed due to a server error",
    });
  }
};

// ---------------------------------------------------------------------------
// Helper — parses a single named value from a raw Cookie header string.
// Returns the value string, or null if the cookie is absent.
// ---------------------------------------------------------------------------
function parseCookie(cookieHeader, name) {
  if (!cookieHeader) return null;

  const cookie = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`));

  if (!cookie) return null;

  const value = cookie.slice(name.length + 1);

  try {
    return decodeURIComponent(value);
  } catch {
    return null;
  }
}
module.exports = { protectAdmin };
