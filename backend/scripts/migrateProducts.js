
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

require("dotenv").config();

const connectDB = require("../config/db");
const Product = require("../models/Product");
const Category = require("../models/Category");
const { uploadImage } = require("../services/imageService");

const products = [
  {
    name: "Decorative Chains",
    category: "Chains",
    collectionSlug: "chains",
    description:
      "A stylish accessory to complement your everyday outfits and special occasions.",
    image: "product-chain.jpg",
    customizable: false,
  },
  {
    name: "Traditional Jhumka Earrings",
    category: "Earrings",
    collectionSlug: "earrings",
    description:
      "Traditional-inspired earrings that add an elegant touch to your look.",
    image: "product-earings.jpg",
    customizable: false,
  },
  {
    name: "Decorative Bangle Set",
    category: "Bangles",
    collectionSlug: "bangles",
    description:
      "A beautiful bangle set for festive occasions, celebrations, and everyday styling.",
    image: "product-bangles.jpg",
    customizable: true,
  },
  {
    name: "Velvet Scrunchies",
    category: "Scrunchies",
    collectionSlug: "scrunchies",
    description:
      "Soft, stylish scrunchies to complete your favourite hairstyles.",
    image: "product-scrunchies.jpg",
    customizable: true,
  },
  {
    name: "Beaded Bracelets",
    category: "Bracelets",
    collectionSlug: "bracelets",
    description:
      "Colourful beaded bracelets that are easy to style and lovely to gift.",
    image: "product-bracelets.jpg",
    customizable: true,
  },
  {
    name: "Decorative Hair Clips",
    category: "Hair Accessories",
    collectionSlug: "hair-accessories",
    description:
      "Cute and stylish hair clips for simple everyday looks.",
    image: "product-clips.jpg",
    customizable: false,
  },
  {
    name: "Beaded Anklet",
    category: "Anklets",
    collectionSlug: "anklets",
    description:
      "A delicate anklet that adds a subtle finishing touch to your outfit.",
    image: "product-anklets.jpg",
    customizable: false,
  },
];

const imageDirectory = path.resolve(
  __dirname,
  "../../sparkey-lane/public"
);

async function migrateProducts() {
  try {
    await connectDB();

    let inserted = 0;
    let skipped = 0;

    for (const product of products) {
      console.log(`\nProcessing: ${product.name}`);

      const existing = await Product.findOne({
        name: product.name,
      });

      if (existing) {
        console.log("Skipped: product already exists.");
        skipped++;
        continue;
      }

      const categoryExists = await Category.findOne({
        name: product.category,
        slug: product.collectionSlug,
        isActive: true,
      });

      if (!categoryExists) {
        throw new Error(
          `Active category not found: ${product.category}`
        );
      }

      const imagePath = path.join(imageDirectory, product.image);

      if (!fs.existsSync(imagePath)) {
        throw new Error(`Image not found: ${imagePath}`);
      }

      const imageBuffer = fs.readFileSync(imagePath);

      console.log("Uploading image to Cloudinary...");

      const uploadedImage = await uploadImage(imageBuffer);

      try {
        await Product.create({
          name: product.name,
          category: product.category,
          collectionSlug: product.collectionSlug,
          description: product.description,
          imageUrl: uploadedImage.imageUrl,
          imagePublicId: uploadedImage.imagePublicId,
          customizable: product.customizable,
          isActive: true,
        });
      } catch (error) {
        // Remove the uploaded image if MongoDB insertion fails.
        await require("../services/imageService").deleteImage(
          uploadedImage.imagePublicId
        );
        throw error;
      }

      console.log("Product inserted successfully.");
      inserted++;
    }

    console.log("\nProduct migration completed.");
    console.log("Inserted:", inserted);
    console.log("Skipped:", skipped);
  } catch (error) {
    console.error("\nProduct migration failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

migrateProducts();
