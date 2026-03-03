// src/pages/AddProduct.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function AddProduct() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [imagePreview, setImagePreview] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    discount: "",
    category: "",
    description: "",
    rating: "",
    reviewCount: "",
    stock: "",
    brand: "",
  });

  const [imageFile, setImageFile] = useState(null);

  const categories = [
    "Woman's Fashion",
    "Men's Fashion",
    "Electronics",
    "Home & Lifestyle",
    "Medicine",
    "Sports & Outdoor",
    "Baby's & Toys",
    "Groceries & Pets",
    "Health & Beauty",
    "Mobiles",
    "Computers",
    "Camera",
    "Headphones",
    "Gaming",
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    const token = localStorage.getItem("token");
    if (!token) {
      setMessage({ type: "error", text: "Please login to add products" });
      setLoading(false);
      return;
    }

    try {
      // Create FormData for file upload
      const data = new FormData();
      data.append("name", formData.name);
      data.append("price", formData.price);
      data.append("discount", formData.discount || 0);
      data.append("category", formData.category);
      data.append("description", formData.description);
      data.append("rating", formData.rating || 4.5);
      data.append("reviewCount", formData.reviewCount || 0);
      data.append("stock", formData.stock || 1);
      data.append("brand", formData.brand || "");

      if (imageFile) {
        data.append("image", imageFile);
      }

      const res = await axios.post("http://localhost:5000/api/products", data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage({ type: "success", text: "Product added successfully!" });
      
      // Reset form
      setTimeout(() => {
        navigate("/products");
      }, 2000);
    } catch (err) {
      console.error("Error adding product:", err);
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Failed to add product. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      price: "",
      discount: "",
      category: "",
      description: "",
      rating: "",
      reviewCount: "",
      stock: "",
      brand: "",
    });
    setImageFile(null);
    setImagePreview(null);
    setMessage({ type: "", text: "" });
  };

  return (
    <div className="px-10 py-8 max-w-5xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link to="/" className="hover:text-black">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-black">Products</Link>
        <span>/</span>
        <span className="text-black">Add Product</span>
      </div>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-7 w-3 rounded-sm bg-red-500" />
          <h1 className="text-4xl font-semibold">Add New Product</h1>
        </div>
        <p className="text-gray-600">Fill in the details below to add a new product to your store</p>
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

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-8">
        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* Product Name */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter product name"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price ($) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Discount */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Discount (%)
            </label>
            <input
              type="number"
              name="discount"
              value={formData.discount}
              onChange={handleInputChange}
              placeholder="0"
              min="0"
              max="100"
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category <span className="text-red-500">*</span>
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-red-500"
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Brand */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Brand
            </label>
            <input
              type="text"
              name="brand"
              value={formData.brand}
              onChange={handleInputChange}
              placeholder="Enter brand name"
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Stock */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stock Quantity
            </label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleInputChange}
              placeholder="0"
              min="0"
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Rating */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rating (0-5)
            </label>
            <input
              type="number"
              name="rating"
              value={formData.rating}
              onChange={handleInputChange}
              placeholder="4.5"
              step="0.1"
              min="0"
              max="5"
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Review Count */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Review Count
            </label>
            <input
              type="number"
              name="reviewCount"
              value={formData.reviewCount}
              onChange={handleInputChange}
              placeholder="0"
              min="0"
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Description */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter product description..."
              rows="5"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-red-500 resize-none"
            ></textarea>
          </div>

          {/* Image Upload */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Image <span className="text-red-500">*</span>
            </label>
            <div className="flex items-start gap-6">
              <div className="flex-1">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-red-500"
                />
                <p className="text-xs text-gray-500 mt-2">
                  <i className="fas fa-info-circle mr-1"></i>
                  Supported formats: JPG, PNG, JPEG. Max size: 5MB
                </p>
              </div>

              {imagePreview && (
                <div className="w-32 h-32 border-2 border-gray-300 rounded-lg overflow-hidden flex items-center justify-center bg-gray-50">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-4 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={handleReset}
            className="px-6 py-3 border border-gray-300 rounded hover:bg-gray-50 transition"
          >
            Reset Form
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3 bg-red-500 text-white rounded hover:bg-red-600 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? (
              <>
                <i className="fas fa-spinner fa-spin"></i>
                Adding...
              </>
            ) : (
              <>
                <i className="fas fa-plus"></i>
                Add Product
              </>
            )}
          </button>
        </div>
      </form>

      {/* Info Box */}
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-start gap-3">
          <i className="fas fa-lightbulb text-blue-500 text-xl mt-1"></i>
          <div>
            <h3 className="font-semibold text-blue-900 mb-2">Tips for Adding Products</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Use clear, high-quality images for better product visibility</li>
              <li>• Write detailed descriptions to help customers make informed decisions</li>
              <li>• Set competitive prices and attractive discounts to boost sales</li>
              <li>• Keep your stock quantities updated to avoid overselling</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddProduct;