const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

const Order = require("../models/Order");
const Product = require("../models/Product");

// API 1: Create a new order
router.post("/", async (req, res) => {
  const { customerName, customerEmail, products } = req.body;

  if (
    !customerName ||
    !customerEmail ||
    !Array.isArray(products) ||
    products.length === 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Please provide customer details and products",
    });
  }

  const session = await mongoose.startSession();

  try {
    let savedOrder;

    await session.withTransaction(async () => {
      // Combine duplicate product entries
      const quantities = new Map();

      for (const item of products) {
        if (
          !mongoose.isValidObjectId(item.productId) ||
          !Number.isInteger(item.quantity) ||
          item.quantity < 1
        ) {
          throw new Error("Invalid product ID or quantity");
        }

        const id = item.productId.toString();

        quantities.set(
          id,
          (quantities.get(id) || 0) + item.quantity
        );
      }

      const orderProducts = [];
      let totalAmount = 0;

      // Check products and calculate total
      for (const [productId, quantity] of quantities) {
        const product = await Product.findById(productId).session(session);

        if (!product) {
          throw new Error("Product not found: " + productId);
        }

        if (product.quantity < quantity) {
          throw new Error("Insufficient stock for " + product.name);
        }

        orderProducts.push({
          product: product._id,
          quantity,
          price: product.price,
        });

        totalAmount += product.price * quantity;
      }

      // Reduce inventory
      for (const item of orderProducts) {
        const result = await Product.updateOne(
          {
            _id: item.product,
            quantity: { $gte: item.quantity },
          },
          {
            $inc: { quantity: -item.quantity },
          },
          { session }
        );

        if (result.modifiedCount !== 1) {
          throw new Error("Stock changed. Please try again.");
        }
      }

      // Save order
      const orders = await Order.create(
        [
          {
            customerName,
            customerEmail,
            products: orderProducts,
            totalAmount,
          },
        ],
        { session }
      );

      savedOrder = orders[0];
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order: savedOrder,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  } finally {
    await session.endSession();
  }
});
// API 2: Get all orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("products.product", "name sku")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});
// API 3: Update order status
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status",
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});
module.exports = router;