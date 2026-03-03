// routes/cartRoutes.js
import express from 'express';
const router = express.Router();
import cartController from'../controller/CartController.js';

// Get Cart
router.get('/', cartController.getCart);

// Add to Cart
router.post('/add', cartController.addToCart);

// Update Quantity
router.put('/update', cartController.updateQuantity);

// Remove from Cart
router.delete('/remove/:productId', cartController.removeFromCart);

// Checkout
router.post('/checkout', cartController.checkout);

export default router;
