import express from "express";
import { auth } from "../middleware/auth.js";
import Order from "../models/Order.js";

const router = express.Router();

router.post("/", auth, async (req, res) => {
  try {
    const { items, shippingAddress, total } = req.body;
    if (!items?.length || !shippingAddress || !total) {
      return res.status(400).json({ message: "Order details are incomplete" });
    }
    const order = await Order.create({
      user: req.user.id,
      items,
      shippingAddress,
      total,
    });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/mine", auth, async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort({
    createdAt: -1,
  });
  res.json(orders);
});

export default router;
