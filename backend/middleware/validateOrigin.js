
const validateOrigin = (req, res, next) => {
  const allowedOrigin = process.env.CLIENT_URL;

  if (!allowedOrigin) {
    console.error("CLIENT_URL is not configured.");

    return res.status(500).json({
      success: false,
      message: "Server configuration error.",
    });
  }

  const requestOrigin = req.get("Origin");

  if (!requestOrigin || requestOrigin !== allowedOrigin) {
    return res.status(403).json({
      success: false,
      message: "Request origin not allowed.",
    });
  }

  next();
};

module.exports = validateOrigin;
