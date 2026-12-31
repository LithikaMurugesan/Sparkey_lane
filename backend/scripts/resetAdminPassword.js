
require("dotenv").config();

const mongoose = require("mongoose");
const readline = require("readline");
const connectDB = require("../config/db");
const Admin = require("../models/Admin");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

async function resetAdminPassword() {
  try {
    const email = (await ask("Enter admin email: ")).trim().toLowerCase();
    const password = await ask("Enter new password (hidden input is not available): ");

    if (!email || password.length < 8) {
      throw new Error("Email is required and password must be at least 8 characters.");
    }

    await connectDB();

    const admin = await Admin.findOne({ email });

    if (!admin) {
      throw new Error("No admin account found with that email.");
    }

    admin.password = password;
    await admin.save();

    console.log("Admin password updated successfully.");
  } catch (error) {
    console.error("Password reset failed:", error.message);
    process.exitCode = 1;
  } finally {
    rl.close();
    await mongoose.disconnect().catch(() => {});
  }
}

resetAdminPassword();
