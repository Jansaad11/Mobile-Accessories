let cart = {
  items: [],
  totalAmount: 0,
  totalItems: 0,
};

// Get Cart
const getCart = (req, res) => {
  res.json(cart);
};

// Add to Cart
const addToCart = (req, res) => {
  const product = req.body;
  const existing = cart.items.find(item => item._id === product._id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.items.push({ ...product, quantity: 1 });
  }

  cart.totalItems += 1;
  cart.totalAmount += product.price;

  res.status(201).json(cart);
};

// Update Quantity
const updateQuantity = (req, res) => {
  const { id, quantity } = req.body;
  const item = cart.items.find(item => item._id === id);

  if (item && quantity > 0) {
    cart.totalItems += quantity - item.quantity;
    cart.totalAmount += (quantity - item.quantity) * item.price;
    item.quantity = quantity;
    return res.json(cart);
  }

  res.status(400).json({ message: "Invalid quantity or item not found" });
};

// Remove from Cart
const removeFromCart = (req, res) => {
  const id = req.params.productId;
  const existing = cart.items.find(item => item._id === id);

  if (existing) {
    cart.totalItems -= existing.quantity;
    cart.totalAmount -= existing.price * existing.quantity;
    cart.items = cart.items.filter(item => item._id !== id);
    return res.json(cart);
  }

  res.status(404).json({ message: "Item not found" });
};

// Checkout
const checkout = (req, res) => {
  const order = { ...cart, date: new Date() };

  // Reset cart after checkout
  cart = {
    items: [],
    totalAmount: 0,
    totalItems: 0,
  };

  res.status(200).json({ message: "Order placed", order });
};

export default {
  getCart,
  addToCart,
  updateQuantity,
  removeFromCart,
  checkout,
};
