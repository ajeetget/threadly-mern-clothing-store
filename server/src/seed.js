import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

const products = [
  {
    name: "Relaxed Linen Shirt",
    slug: "relaxed-linen-shirt",
    description: "Breathable linen blend shirt with a relaxed silhouette.",
    category: "Men", type: "Shirts", price: 1899, compareAtPrice: 2499,
    images: ["https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=85"],
    sizes: ["S","M","L","XL"], colors: ["Ivory","Sky"], featured: true, stock: 30
  },
  {
    name: "Everyday Oversized Tee",
    slug: "everyday-oversized-tee",
    description: "Heavyweight cotton tee made for an easy everyday fit.",
    category: "Unisex", type: "T-Shirts", price: 999, compareAtPrice: 1299,
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85"],
    sizes: ["S","M","L","XL","XXL"], colors: ["White","Black","Stone"], featured: true, stock: 50
  },
  {
    name: "Tailored Wide-Leg Trousers",
    slug: "tailored-wide-leg-trousers",
    description: "High-rise wide-leg trousers with a clean tailored finish.",
    category: "Women", type: "Trousers", price: 2299,
    images: ["https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85"],
    sizes: ["XS","S","M","L","XL"], colors: ["Black","Charcoal"], featured: true, stock: 18
  },
  {
    name: "Minimal Knit Cardigan",
    slug: "minimal-knit-cardigan",
    description: "Soft textured knit cardigan for effortless layering.",
    category: "Women", type: "Knitwear", price: 2699, compareAtPrice: 3299,
    images: ["https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=85"],
    sizes: ["S","M","L"], colors: ["Cream","Brown"], featured: false, stock: 16
  },
  {
    name: "Utility Overshirt",
    slug: "utility-overshirt",
    description: "Structured cotton overshirt with utility-inspired pockets.",
    category: "Men", type: "Jackets", price: 2499,
    images: ["https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=85"],
    sizes: ["S","M","L","XL"], colors: ["Olive","Sand"], featured: true, stock: 24
  },
  {
    name: "Ribbed Midi Dress",
    slug: "ribbed-midi-dress",
    description: "Figure-skimming ribbed midi dress with a refined neckline.",
    category: "Women", type: "Dresses", price: 1999, compareAtPrice: 2799,
    images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85"],
    sizes: ["XS","S","M","L"], colors: ["Black","Burgundy"], featured: true, stock: 20
  }
];

await mongoose.connect(process.env.MONGO_URI);
await Product.deleteMany({});
await Product.insertMany(products);
console.log("Seeded products");
await mongoose.disconnect();
