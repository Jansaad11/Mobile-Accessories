// src/pages/ProductDetail.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams, useNavigate } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState("");
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    fetchProductDetail();
    checkWishlistStatus();
  }, [id]);

  const fetchProductDetail = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/products/${id}`);
      setProduct(res.data);
      setSelectedImage(`http://localhost:5000${res.data.image}`);

      // Fetch related products from same category
      const allProducts = await axios.get("http://localhost:5000/api/products");
      const related = allProducts.data
        .filter((p) => p.category === res.data.category && p._id !== id)
        .slice(0, 4);
      setRelatedProducts(related);
    } catch (err) {
      console.error("Error fetching product:", err);
    } finally {
      setLoading(false);
    }
  };

  const checkWishlistStatus = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await axios.get("http://localhost:5000/api/wishlist", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const isInWishlist = res.data.some((p) => p._id === id);
      setIsWishlisted(isInWishlist);
    } catch (err) {
      console.error("Error checking wishlist:", err);
    }
  };

  const toggleWishlist = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setMessage({ type: "error", text: "Please login to add to wishlist" });
      setTimeout(() => setMessage({ type: "", text: "" }), 3000);
      return;
    }

    try {
      if (isWishlisted) {
        await axios.delete(`http://localhost:5000/api/wishlist/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setIsWishlisted(false);
        setMessage({ type: "success", text: "Removed from wishlist" });
      } else {
        await axios.post(
          `http://localhost:5000/api/wishlist/${id}`,
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setIsWishlisted(true);
        setMessage({ type: "success", text: "Added to wishlist" });
      }
      setTimeout(() => setMessage({ type: "", text: "" }), 3000);
    } catch (err) {
      console.error("Error toggling wishlist:", err);
      setMessage({ type: "error", text: "Failed to update wishlist" });
      setTimeout(() => setMessage({ type: "", text: "" }), 3000);
    }
  };

  const addToCart = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setMessage({ type: "error", text: "Please login to add to cart" });
      setTimeout(() => setMessage({ type: "", text: "" }), 3000);
      return;
    }

    try {
      await axios.post(
        `http://localhost:5000/api/cart`,
        { productId: id, quantity },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage({ type: "success", text: "Added to cart successfully!" });
      setTimeout(() => setMessage({ type: "", text: "" }), 3000);
    } catch (err) {
      console.error("Error adding to cart:", err);
      setMessage({ type: "error", text: "Failed to add to cart" });
      setTimeout(() => setMessage({ type: "", text: "" }), 3000);
    }
  };

  const buyNow = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    await addToCart();
    setTimeout(() => {
      navigate("/cart");
    }, 1000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <i className="fas fa-spinner fa-spin text-4xl text-red-500"></i>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6">
        <i className="fas fa-box-open text-6xl text-gray-300 mb-4"></i>
        <h2 className="text-2xl font-semibold mb-2">Product Not Found</h2>
        <Link to="/products" className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600 mt-4">
          Back to Products
        </Link>
      </div>
    );
  }

  const finalPrice = product.price - (product.price * (product.discount || 0)) / 100;
  const savings = product.price - finalPrice;

  return (
    <div className="px-10 py-8 max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link to="/" className="hover:text-black">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-black">Products</Link>
        <span>/</span>
        <span className="text-black">{product.category}</span>
        <span>/</span>
        <span className="text-black">{product.name}</span>
      </div>

      {/* Message Alert */}
      {message.text && (
        <div
          className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
            message.type === "success"
              ? "bg-green-50 text-green-700 border border-green-200"
              : "bg-red-50 text-red-700 border border-red-200"
          }`}
        >
          <i className={`fas ${message.type === "success" ? "fa-check-circle" : "fa-exclamation-circle"}`}></i>
          <span>{message.text}</span>
        </div>
      )}

      {/* Product Detail Section */}
      <div className="grid grid-cols-2 gap-12 mb-16">
        {/* Left: Images */}
        <div>
          {/* Main Image */}
          <div className="bg-gray-50 rounded-lg p-8 mb-4 flex items-center justify-center min-h-[400px]">
            <img
              src={selectedImage}
              alt={product.name}
              className="max-w-full max-h-[400px] object-contain"
            />
          </div>

          {/* Thumbnail Images */}
          <div className="grid grid-cols-4 gap-4">
            {[product.image, product.image, product.image, product.image].map((img, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedImage(`http://localhost:5000${img}`)}
                className={`bg-gray-50 rounded-lg p-4 cursor-pointer border-2 transition ${
                  selectedImage === `http://localhost:5000${img}`
                    ? "border-red-500"
                    : "border-transparent hover:border-gray-300"
                }`}
              >
                <img
                  src={`http://localhost:5000${img}`}
                  alt={`${product.name} ${idx + 1}`}
                  className="w-full h-20 object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Product Info */}
        <div>
          <h1 className="text-3xl font-semibold mb-3">{product.name}</h1>

          {/* Rating & Reviews */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center text-yellow-400 text-sm">
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i}>{i < Math.floor(product.rating || 4.5) ? "★" : "☆"}</span>
              ))}
              <span className="ml-2 text-gray-600">({product.reviewCount || 99} Reviews)</span>
            </div>
            <span className="text-gray-300">|</span>
            <span className={`text-sm ${product.stock > 0 ? "text-green-500" : "text-red-500"}`}>
              {product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}
            </span>
          </div>

          {/* Price */}
          <div className="mb-6">
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-red-500">${finalPrice.toFixed(2)}</span>
              {product.discount > 0 && (
                <>
                  <span className="text-xl text-gray-400 line-through">${product.price.toFixed(2)}</span>
                  <span className="bg-red-100 text-red-600 px-3 py-1 rounded text-sm font-semibold">
                    {product.discount}% OFF
                  </span>
                </>
              )}
            </div>
            {savings > 0 && (
              <p className="text-sm text-green-600 mt-2">
                <i className="fas fa-tag mr-1"></i>
                You save ${savings.toFixed(2)}
              </p>
            )}
          </div>

          {/* Description */}
          <div className="mb-6 pb-6 border-b border-gray-200">
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          {/* Product Details */}
          <div className="mb-6 space-y-3 text-sm">
            {product.brand && (
              <div className="flex items-center gap-2">
                <span className="text-gray-600 font-medium w-24">Brand:</span>
                <span className="text-gray-900">{product.brand}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <span className="text-gray-600 font-medium w-24">Category:</span>
              <span className="text-gray-900">{product.category}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-600 font-medium w-24">Availability:</span>
              <span className={product.stock > 0 ? "text-green-600" : "text-red-600"}>
                {product.stock > 0 ? "In Stock" : "Out of Stock"}
              </span>
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Quantity:</label>
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 hover:bg-gray-100 transition"
                >
                  <i className="fas fa-minus text-sm"></i>
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-16 text-center border-x border-gray-300 py-3 focus:outline-none"
                  min="1"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 hover:bg-gray-100 transition"
                >
                  <i className="fas fa-plus text-sm"></i>
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={buyNow}
              disabled={product.stock === 0}
              className="flex-1 bg-red-500 text-white py-3 rounded hover:bg-red-600 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Buy Now
            </button>
            <button
              onClick={addToCart}
              disabled={product.stock === 0}
              className="flex-1 border-2 border-red-500 text-red-500 py-3 rounded hover:bg-red-50 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <i className="fas fa-shopping-cart mr-2"></i>
              Add to Cart
            </button>
            <button
              onClick={toggleWishlist}
              className={`w-12 h-12 flex items-center justify-center border-2 rounded transition ${
                isWishlisted
                  ? "border-red-500 bg-red-50 text-red-500"
                  : "border-gray-300 hover:border-red-500 hover:text-red-500"
              }`}
            >
              <i className={`fa-heart text-xl ${isWishlisted ? "fa-solid" : "fa-regular"}`}></i>
            </button>
          </div>

          {/* Delivery Info */}
          <div className="border border-gray-200 rounded-lg divide-y">
            <div className="p-4 flex items-center gap-4">
              <i className="fas fa-truck text-2xl text-gray-600"></i>
              <div>
                <h4 className="font-semibold text-sm">Free Delivery</h4>
                <p className="text-xs text-gray-600">Enter your postal code for Delivery Availability</p>
              </div>
            </div>
            <div className="p-4 flex items-center gap-4">
              <i className="fas fa-rotate-left text-2xl text-gray-600"></i>
              <div>
                <h4 className="font-semibold text-sm">Return Delivery</h4>
                <p className="text-xs text-gray-600">Free 30 Days Delivery Returns. Details</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <div className="flex items-center gap-4 mb-6">
            <div className="h-7 w-3 rounded-sm bg-red-500" />
            <h2 className="text-2xl font-semibold">Related Products</h2>
          </div>

          <div className="grid grid-cols-4 gap-8">
            {relatedProducts.map((relatedProduct) => (
              <Link
                key={relatedProduct._id}
                to={`/product/${relatedProduct._id}`}
                className="group rounded-lg p-4 shadow hover:shadow-lg transition"
              >
                <div className="bg-gray-50 rounded-lg p-4 mb-4 flex items-center justify-center h-40">
                  <img
                    src={`http://localhost:5000${relatedProduct.image}`}
                    alt={relatedProduct.name}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                <h3 className="font-medium text-sm mb-2 group-hover:text-red-500 transition">
                  {relatedProduct.name}
                </h3>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-red-500 font-semibold">
                    ${(relatedProduct.price - (relatedProduct.price * (relatedProduct.discount || 0)) / 100).toFixed(2)}
                  </span>
                  {relatedProduct.discount > 0 && (
                    <span className="line-through text-gray-400">${relatedProduct.price.toFixed(2)}</span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default ProductDetail;