// routes/orderRoutes.js
import express from "express";
import nodemailer from "nodemailer";
import Order from "../models/Order.js";
import User from "../models/user.js";
import { protect } from "../middleware/authMiddleware.js"; // 👈 use named import

const router = express.Router();

// Place Order
router.post("/", protect, async (req, res) => {
  const {
    firstName,
    companyName,
    streetAddress,
    apartment,
    city,
    phone,
    email,
    items,
    total,
    paymentMethod,
  } = req.body;

  try {
    // Save new order
    const newOrder = new Order({
      user: req.user.id,
      firstName,
      companyName,
      streetAddress,
      apartment,
      city,
      phone,
      email,
      items,
      total,
      paymentMethod,
    });

    await newOrder.save();

    // Save order in user's cart history
    const user = await User.findById(req.user.id);
    if (user) {
      user.cartHistory.push({
        items: items.map((item) => ({
          product: item._id,
          quantity: item.quantity,
          price: item.price,
        })),
        totalAmount: total,
      });
      await user.save();
    }

    // Send order confirmation email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.ADMIN_EMAIL,
        pass: process.env.ADMIN_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.ADMIN_EMAIL,
      to: "mukamraatt@gmail.com",
      subject: "🛒 New Order Received",
      html: `
        <h3>🛒 New Order Received</h3>
        <p><strong>Name:</strong> ${firstName}</p>
      `,
    });

    res.status(200).json({ message: "Order placed and email sent!" });
  } catch (err) {
    res.status(500).json({ message: "Order placement failed" });
  }
});

export default router;
