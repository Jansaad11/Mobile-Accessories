import React, { useEffect, useState } from "react";
import { Trash2, Plus, Minus } from "lucide-react";

function Cart() {
  const [cart, setCart] = useState([]);

  // ✅ Load cart from localStorage when component mounts
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  // ✅ Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ✅ Quantity handlers
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(1, item.quantity - 1) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart
    .reduce((sum, item) => sum + item.price * item.quantity, 0)
    .toFixed(2);

  if (cart.length === 0) {
    return (
      <div className="container text-center py-5">
        <h2 className="text-muted">🛒 Your Cart is Empty</h2>
        <p>Add some products from the Home page to see them here!</p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4 rainbow-text">🛍️ Your Shopping Cart</h2>
      <div className="row g-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="col-md-6 col-lg-4 animate-fadeInUp"
          >
            <div className="card shadow-lg border-0 rounded-4 h-100 futuristic-card">
              <img
                src={item.image}
                alt={item.name}
                className="card-img-top sparkle-border rounded-top-4"
                style={{
                  height: "220px",
                  objectFit: "contain",
                  backgroundColor: "#f8f9fa",
                }}
              />
              <div className="card-body text-center d-flex flex-column">
                <h5 className="fw-bold">{item.name}</h5>
                <p className="text-primary fw-semibold mb-1">
                  ${item.price.toFixed(2)}
                </p>
                <div className="d-flex justify-content-center align-items-center mb-3">
                  <button
                    className="btn btn-outline-dark btn-sm rounded-circle me-2"
                    onClick={() => decreaseQty(item.id)}
                  >
                    <Minus size={14} />
                  </button>
                  <span className="fw-bold">{item.quantity}</span>
                  <button
                    className="btn btn-outline-dark btn-sm rounded-circle ms-2"
                    onClick={() => increaseQty(item.id)}
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <button
                  className="btn btn-danger btn-sm mt-auto rounded-pill"
                  onClick={() => removeItem(item.id)}
                >
                  <Trash2 size={16} className="me-2" /> Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Total Section */}
      <div className="text-center mt-5">
        <h4 className="fw-bold">Total: ${total}</h4>
        <button className="btn btn-success btn-lg mt-3 rounded-pill shadow">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;
