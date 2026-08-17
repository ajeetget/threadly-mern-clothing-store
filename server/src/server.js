import dns from "dns";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";

import authRoutes from "./routes/authRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import productRoutes from "./routes/productRoutes.js";

// ===============================
// DNS
// ===============================

dns.setServers(["8.8.8.8", "8.8.4.4"]);

dotenv.config();

const app = express();

// ===============================
// Middleware
// ===============================

app.use(cors());
app.use(express.json());

// ===============================
// Health Check
// ===============================

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Threadly API is healthy",
    database:
      mongoose.connection.readyState === 1
        ? "connected"
        : "disconnected",
  });
});

// ===============================
// Routes
// ===============================

app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

// ===============================
// MongoDB Connection
// ===============================

async function connectDB() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing");
    }

    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.MONGO_URI);

      console.log("MongoDB connected successfully");
    }
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
}

// ===============================
// Local Development
// ===============================

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== "production") {
  connectDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`
=================================
       THREADLY API SERVER
=================================
API: http://localhost:${PORT}
Health: http://localhost:${PORT}/api/health
Products: http://localhost:${PORT}/api/products
=================================
        `);
      });
    })
    .catch((error) => {
      console.error("Server startup failed:", error.message);
      process.exit(1);
    });
}

// ===============================
// Vercel
// ===============================

export default app;