import express from "express";
import Order from "../models/Order.js";
const router = express.Router();


router.post("/", async (req, res) => {
  try {
    const { customer, items, ingredients, ingredientsTotal, total } = req.body;

    if (!customer || !items || items.length === 0) {
      return res
        .status(400)
        .json({ message: "Customer details and at least one item are required." });
    }

    const order = await Order.create({
      customer,
      items,
      ingredients: ingredients || [],
      ingredientsTotal: ingredientsTotal || 0,
      total,
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
