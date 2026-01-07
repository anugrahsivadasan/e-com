import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import products from "../data/products.json";
import { useCart } from "../context/CartContext.jsx"; // connect to cart

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === Number(id));

  const { cartItems, addToCart, removeFromCart } = useCart(); // cart context

  const [saved, setSaved] = useState(false);

  if (!product) {
    return <p className="text-center mt-10">Product not found</p>;
  }

  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 5);

  // Check if product is already in cart
  useEffect(() => {
    setSaved(cartItems.some((p) => p.id === product.id));
  }, [cartItems, product.id]);

  // Add / Remove product from cart
  const toggleSaveToCart = () => {
    if (saved) {
      removeFromCart(product.id);
    } else {
      addToCart(product); // automatically adds qty = 1 in context
    }
  };

  // Buy Now handler
  const handleBuyNow = () => {
    if (!saved) addToCart(product); // ensure product is in cart
    navigate("/cart"); // redirect to cart page
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* Top Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Image */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-contain hover:scale-105 transition"
          />
        </div>

        {/* Product Info */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{product.name}</h1>

          <div className="flex items-center gap-3">
            <span className="text-xl font-bold text-green-600">₹{product.price}</span>
            <span className="line-through text-gray-400">₹{product.price + 500}</span>
            <span className="text-sm text-green-600 font-semibold">20% OFF</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
              ⭐ {product.rating}
            </span>
            <span className="text-gray-500">(1,245 ratings)</span>
          </div>

          <p className="text-gray-600">
            High quality {product.category} product with premium materials and modern design.
          </p>

          {/* Delivery */}
          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="font-medium">
              🚚 Delivery by{" "}
              <span className="font-semibold">{deliveryDate.toDateString()}</span>
            </p>
            <p className="text-sm text-gray-500">Free delivery available</p>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-4">
            <button
              onClick={toggleSaveToCart}
              className="flex-1 bg-black text-white py-3 rounded-xl font-medium hover:opacity-90"
            >
              {saved ? "Remove from Cart" : "Add to Cart"}
            </button>
            <button
              onClick={handleBuyNow}
              className="flex-1 border border-black py-3 rounded-xl font-medium hover:bg-black hover:text-white transition"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-14">
        <h2 className="text-2xl font-bold mb-4">Customer Reviews</h2>

        <div className="space-y-4">
          {[1, 2, 3].map((_, index) => (
            <div
              key={index}
              className="bg-white shadow rounded-xl p-4"
            >
              <div className="flex items-center justify-between">
                <p className="font-semibold">User {index + 1}</p>
                <span className="text-yellow-500">⭐ 4.5</span>
              </div>
              <p className="text-gray-600 mt-2">
                Excellent product quality, fast delivery, and good packaging.
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
