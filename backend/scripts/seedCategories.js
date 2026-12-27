
const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = require("../config/db");
const Category = require("../models/Category");

const categories = [
  { name: "Chains", slug: "chains" },
  { name: "Earrings", slug: "earrings" },
  { name: "Bangles", slug: "bangles" },
  { name: "Scrunchies", slug: "scrunchies" },
  { name: "Bracelets", slug: "bracelets" },
  { name: "Hair Accessories", slug: "hair-accessories" },
  { name: "Anklets", slug: "anklets" },
];

async function seedCategories() {
  try {
    await connectDB();

    for (const category of categories) {
      await Category.updateOne(
        { slug: category.slug },
        { $setOnInsert: category },
        { upsert: true }
      );
    }

    console.log("Categories seeded successfully.");

    const savedCategories = await Category.find()
      .select("name slug isActive")
      .sort({ name: 1 });

    console.table(
      savedCategories.map((category) => ({
        name: category.name,
        slug: category.slug,
        isActive: category.isActive,
      }))
    );

    console.log("Total categories:", savedCategories.length);
  } catch (error) {
    console.error("Category seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedCategories();