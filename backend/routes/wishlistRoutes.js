import express from "express";
import User from "../models/user.js";
import {protect} from "../middleware/authMiddleware.js";

const router = express.Router();

// Get Wishlist
router.get("/", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("wishlist");
    res.json(user.wishlist);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch wishlist" });
  }
});

// Add to Wishlist
router.post("/:productId", protect, async (req, res) => {
  const user = await User.findById(req.user.id);

  if (!user.wishlist.includes(req.params.productId)) {
    user.wishlist.push(req.params.productId);
    await user.save();
  }

  res.json({ message: "Added to wishlist" });
});

// Remove from Wishlist
router.delete("/:productId", protect, async (req, res) => {
  const user = await User.findById(req.user.id);

  user.wishlist = user.wishlist.filter(
    (id) => id.toString() !== req.params.productId
  );

  await user.save();
  res.json({ message: "Removed from wishlist" });
});

export default router;
