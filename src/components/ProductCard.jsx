import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useCart } from "../context/CartContext.jsx"; // import cart context

function ProductCard({ item }) {
  const navigate = useNavigate();
  const { cartItems, addToCart, removeFromCart } = useCart(); // get context functions

  const [saved, setSaved] = useState(false);

  // Check if item already in cart
  useEffect(() => {
    setSaved(cartItems.some((p) => p.id === item.id));
  }, [cartItems, item.id]);

  const toggleSaveToCart = () => {
    if (saved) {
      removeFromCart(item.id);
    } else {
      addToCart(item); // automatically adds qty = 1 in context
    }
  };

  return (
    <div className="group relative bg-white/80 backdrop-blur-lg border border-gray-200 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 max-w-xs overflow-hidden">

      {/* Save / Like Icon */}
      <button
        onClick={toggleSaveToCart}
        className="absolute top-3 right-3 z-10 bg-white text-red-500 p-2 rounded-full shadow-lg hover:scale-110 transition"
        title="Save to Cart"
      >
        {saved ? <FaHeart size={14} /> : <FaRegHeart size={14} />}
      </button>

      {/* Image Section */}
      <div className="relative bg-gray-50 rounded-t-2xl overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="h-40 w-full object-contain p-4 transition-transform duration-300 group-hover:scale-110"
        />

        {/* Category Badge */}
        <span className="absolute top-3 left-3 bg-black text-white text-xs px-3 py-1 rounded-full capitalize">
          {item.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 text-center">
        <h2 className="text-lg font-semibold text-gray-800 truncate">
          {item.name}
        </h2>

        <div className="flex items-center justify-center gap-2 mt-2">
          <p className="text-xl font-bold text-black">₹{item.price}</p>
          <span className="text-sm text-green-600 font-medium">
            Free Delivery
          </span>
        </div>

        {/* Rating */}
        <div className="flex justify-center mt-2">
          <span className="bg-yellow-100 text-yellow-700 text-sm font-semibold px-3 py-1 rounded-full">
            ⭐ {item.rating}
          </span>
        </div>

        {/* CTA */}
        <button
          onClick={() => navigate(`/product/${item.id}`)}
          className="mt-4 w-full bg-gradient-to-r from-black to-gray-700 text-white py-2 rounded-xl font-medium tracking-wide hover:opacity-90 transition"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
