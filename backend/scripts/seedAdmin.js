/**
 * seedAdmin.js
 *
 * Creates the initial admin account for SparkeyLane.
 *
 * Usage:
 *   Add ADMIN_USERNAME, ADMIN_EMAIL, ADMIN_PASSWORD to backend/.env
 *   then run:  node scripts/seedAdmin.js
 *
 * The Admin model's pre-save hook hashes the password automatically.
 * Never pass a pre-hashed value — pass the plain-text password here.
 */

require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Admin = require("../models/Admin");

async function seedAdmin() {
  // --- 1. Validate required environment variables ---

  const { ADMIN_USERNAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

  const missing = [];
  if (!ADMIN_USERNAME) missing.push("ADMIN_USERNAME");
  if (!ADMIN_EMAIL) missing.push("ADMIN_EMAIL");
  if (!ADMIN_PASSWORD) missing.push("ADMIN_PASSWORD");

  if (missing.length > 0) {
    console.error(
      `Error: The following environment variables are missing from .env:\n  ${missing.join(", ")}\n` +
        `Add them to backend/.env and run the script again.`
    );
    process.exit(1);
  }

  // --- 2. Connect to MongoDB ---

  try {
    await connectDB();
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }

  // --- 3. Check for an existing admin with the same email or username ---

  try {
    const existing = await Admin.findOne({
      $or: [
        { email: ADMIN_EMAIL.toLowerCase().trim() },
        { username: ADMIN_USERNAME.trim() },
      ],
    });

    if (existing) {
      // Report which field matched without printing any credential values
      const conflict =
        existing.email === ADMIN_EMAIL.toLowerCase().trim()
          ? "email"
          : "username";

      console.log(
        `Admin account already exists (matched on ${conflict}). No changes were made.`
      );
      await mongoose.disconnect();
      process.exit(0);
    }

    // --- 4. Create the admin account ---
    // Pass plain-text password — the pre-save hook in Admin.js hashes it.

    await Admin.create({
      username: ADMIN_USERNAME.trim(),
      email: ADMIN_EMAIL.trim(),
      password: ADMIN_PASSWORD,
    });

    console.log("Admin account created successfully.");
    console.log(`  Username : ${ADMIN_USERNAME.trim()}`);
    console.log(`  Email    : ${ADMIN_EMAIL.toLowerCase().trim()}`);
    // Password is intentionally not printed
  } catch (error) {
    console.error("Failed to create admin account:", error.message);
    await mongoose.disconnect();
    process.exit(1);
  }

  // --- 5. Close the connection ---

  await mongoose.disconnect();
  console.log("Database connection closed.");
  process.exit(0);
}

seedAdmin();
