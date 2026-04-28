import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import connectDB from "../dbConfig/posDB.js";
import { categoryModel } from "../modals/Category.js";
import { productModel } from "../modals/Product.js";

const categories = [
  {
    cName: "Fish Tanks",
    cImage:
      "https://images.unsplash.com/photo-1642375143840-0c7e9db07b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGZpc2glMjB0YW5rfGVufDF8fHx8MTc3MjI5NjQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    cIcon: "container"
  },
  {
    cName: "Filters",
    cImage:
      "https://images.unsplash.com/photo-1667763207293-fab06a1accb1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGZpbHRlciUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NzIyMDA0Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    cIcon: "filter"
  },
  {
    cName: "Lights",
    cImage:
      "https://images.unsplash.com/photo-1545613556-697d689a8dae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGxlZCUyMGxpZ2h0fGVufDF8fHx8MTc3MjIyMzI2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    cIcon: "lightbulb"
  },
  {
    cName: "Decorations",
    cImage:
      "https://images.unsplash.com/photo-1546026423-cc4642628d2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGRlY29yYXRpb25zJTIwY29yYWx8ZW58MXx8fHwxNzcyMjk2NDg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    cIcon: "sparkles"
  },
  {
    cName: "Food",
    cImage:
      "https://images.unsplash.com/photo-1652459569826-ed99561223af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXNoJTIwZm9vZCUyMHBlbGxldHN8ZW58MXx8fHwxNzcyMjAwNDc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    cIcon: "apple"
  },
  {
    cName: "Accessories",
    cImage:
      "https://images.unsplash.com/photo-1663229050017-503dbebdd573?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGFjY2Vzc29yaWVzJTIwdG9vbHN8ZW58MXx8fHwxNzcyMjk2NDg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    cIcon: "wrench"
  }
];

const products = [
  {
    name: "Crystal Clear Glass Tank 50L",
    price: 149.99,
    image:
      "https://images.unsplash.com/photo-1642375143840-0c7e9db07b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGZpc2glMjB0YW5rfGVufDF8fHx8MTc3MjI5NjQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Fish Tanks",
    description:
      "Premium quality glass aquarium tank perfect for both beginners and experienced aquarists. Features crystal-clear glass for optimal viewing.",
    specifications: {
      Capacity: "50 Liters",
      Dimensions: "60 x 30 x 35 cm",
      Material: "High-grade glass",
      Weight: "12 kg"
    },
    stock: 15,
    brand: "AquaPro"
  },
  {
    name: "Ultra Filter Pro X200",
    price: 79.99,
    image:
      "https://images.unsplash.com/photo-1667763207293-fab06a1accb1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGZpbHRlciUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NzIyMDA0Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Filters",
    description:
      "Advanced filtration system with triple-stage filtering. Keeps your water crystal clear and your fish healthy.",
    specifications: {
      "Flow Rate": "200 L/h",
      Power: "8W",
      "Suitable For": "Up to 100L tanks",
      "Filter Type": "Internal"
    },
    stock: 32,
    brand: "FilterMax"
  },
  {
    name: "LED Spectrum Light Bar",
    price: 59.99,
    image:
      "https://images.unsplash.com/photo-1545613556-697d689a8dae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGxlZCUyMGxpZ2h0fGVufDF8fHx8MTc3MjIyMzI2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Lights",
    description:
      "Full spectrum LED lighting to promote healthy plant growth and showcase your fish in their best colors.",
    specifications: {
      Power: "24W",
      "Light Output": "2400 lumens",
      "Color Temperature": "6500K",
      Length: "60 cm"
    },
    stock: 24,
    brand: "LuminaAqua"
  },
  {
    name: "Coral Reef Rock Formation",
    price: 34.99,
    image:
      "https://images.unsplash.com/photo-1546026423-cc4642628d2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGRlY29yYXRpb25zJTIwY29yYWx8ZW58MXx8fHwxNzcyMjk2NDg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Decorations",
    description:
      "Realistic coral reef decoration that provides hiding spots and enhances the natural beauty of your aquarium.",
    specifications: {
      Material: "Resin",
      Size: "Medium",
      "Safe For": "Freshwater and Saltwater",
      Dimensions: "20 x 15 x 12 cm"
    },
    stock: 45,
    brand: "ReefDecor"
  },
  {
    name: "Premium Tropical Fish Flakes",
    price: 12.99,
    image:
      "https://images.unsplash.com/photo-1652459569826-ed99561223af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXNoJTIwZm9vZCUyMHBlbGxldHN8ZW58MXx8fHwxNzcyMjAwNDc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Food",
    description:
      "Nutritionally balanced flakes for all tropical fish. Contains vitamins and minerals for vibrant colors and healthy growth.",
    specifications: {
      Weight: "200g",
      Type: "Flakes",
      "Suitable For": "All tropical fish",
      Ingredients: "Fish meal, vitamins, minerals"
    },
    stock: 67,
    brand: "NutriAqua"
  },
  {
    name: "Professional Cleaning Kit",
    price: 24.99,
    image:
      "https://images.unsplash.com/photo-1663229050017-503dbebdd573?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGFjY2Vzc29yaWVzJTIwdG9vbHN8ZW58MXx8fHwxNzcyMjk2NDg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Accessories",
    description:
      "Complete cleaning kit with algae scraper, gravel vacuum, and glass cleaner. Everything you need for tank maintenance.",
    specifications: {
      Includes: "Scraper, vacuum, net, brush",
      Material: "Stainless steel and plastic",
      "Handle Length": "Extendable to 80cm",
      Pieces: "5"
    },
    stock: 28,
    brand: "CleanAqua"
  },
  {
    name: "Nano Cube Tank 20L",
    price: 89.99,
    image:
      "https://images.unsplash.com/photo-1642375143840-0c7e9db07b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGZpc2glMjB0YW5rfGVufDF8fHx8MTc3MjI5NjQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Fish Tanks",
    description:
      "Compact cube-shaped tank perfect for desktop or small spaces. Ideal for shrimp or small fish.",
    specifications: {
      Capacity: "20 Liters",
      Dimensions: "30 x 30 x 30 cm",
      Material: "Ultra-clear glass",
      Weight: "6 kg"
    },
    stock: 19,
    brand: "AquaPro"
  },
  {
    name: "Canister Filter 400",
    price: 129.99,
    image:
      "https://images.unsplash.com/photo-1667763207293-fab06a1accb1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGZpbHRlciUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NzIyMDA0Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Filters",
    description:
      "Professional-grade external canister filter for large aquariums. Whisper-quiet operation with powerful filtration.",
    specifications: {
      "Flow Rate": "400 L/h",
      Power: "15W",
      "Suitable For": "Up to 200L tanks",
      "Filter Type": "External"
    },
    stock: 11,
    brand: "FilterMax"
  }
];

const seed = async () => {
  await connectDB();

  const categoryMap = new Map();
  for (const category of categories) {
    const saved = await categoryModel.findOneAndUpdate(
      { cName: category.cName },
      { $set: category },
      { new: true, upsert: true }
    );
    categoryMap.set(category.cName, saved._id);
  }

  for (const product of products) {
    const categoryId = categoryMap.get(product.category);
    if (!categoryId) continue;
    await productModel.findOneAndUpdate(
      { pName: product.name, pCategory: categoryId },
      {
        $set: {
          pName: product.name,
          pQuantity: product.stock,
          pSalePrice: String(product.price),
          pOrgPrice: String(product.price),
          pDisPrice: String(product.price),
          pCategory: categoryId,
          pDescription: product.description,
          pBrand: product.brand,
          pSpecs: product.specifications,
          pImg: product.image ? [product.image] : [],
          pStatus: true
        }
      },
      { new: true, upsert: true }
    );
  }

  console.log("Seed completed.");
  await mongoose.connection.close();
};

seed().catch(async (err) => {
  console.error("Seed failed:", err);
  await mongoose.connection.close();
  process.exit(1);
});
