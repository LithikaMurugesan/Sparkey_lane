
const multer = require("multer");

const allowedMimeTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
  },
  fileFilter: (req, file, cb) => {
    if (!allowedMimeTypes.includes(file.mimetype)) {
      return cb(
        new Error("Only JPEG, PNG and WebP images are allowed")
      );
    }

    cb(null, true);
  },
});

// Verify the actual image file signature.
const validateImageContent = (req, res, next) => {
  if (!req.file) {
    return next();
  }

  const buffer = req.file.buffer;

  const isJPEG =
    buffer.length >= 3 &&
    buffer[0] === 0xff &&
    buffer[1] === 0xd8 &&
    buffer[2] === 0xff;

  const isPNG =
    buffer.length >= 8 &&
    buffer.subarray(0, 8).equals(
      Buffer.from([
        0x89, 0x50, 0x4e, 0x47,
        0x0d, 0x0a, 0x1a, 0x0a,
      ])
    );

  const isWebP =
    buffer.length >= 12 &&
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP";

  const actualMimeType = isJPEG
    ? "image/jpeg"
    : isPNG
      ? "image/png"
      : isWebP
        ? "image/webp"
        : null;

  if (!actualMimeType || actualMimeType !== req.file.mimetype) {
    return res.status(400).json({
      success: false,
      message: "Invalid image file. Upload a genuine JPEG, PNG or WebP image.",
    });
  }

  next();
};

module.exports = {
  upload,
  validateImageContent,
};
