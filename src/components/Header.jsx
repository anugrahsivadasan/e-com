import { FaShoppingCart, FaHeart, FaUser, FaBars } from 'react-icons/fa';
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import FilterPanel from './FilterPanel';

function Header({ searchTerm, onSearchChange, onFilterChange, cartItemCount = 0 }) {
  const navigate = useNavigate();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showPanel, setShowPanel] = useState(false);

  const togglePanel = () => setShowPanel(!showPanel);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between py-4">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src="https://static.vecteezy.com/system/resources/previews/020/267/892/non_2x/shopping-cart-icon-for-your-website-design-logo-app-ui-free-vector.jpg"
            alt="Shop Logo"
            className="w-12 h-12 rounded-full object-cover shadow-md"
          />
          <h1 className="text-3xl md:text-4xl font-bold italic text-gray-800">
            Exclusive Shop
          </h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-gray-700 font-semibold">
          <a href="#" className="hover:text-black transition">Home</a>
          <a href="#" className="hover:text-black transition">Products</a>
          <a href="#" className="hover:text-black transition">Contact</a>

          {/* Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition w-64"
            />
            <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">🔍</span>
          </div>

          {/* Filters Button */}
          <button
            onClick={togglePanel}
            className="bg-purple-500 text-white px-4 py-2 rounded-full shadow hover:scale-105 transition"
          >
            Filters
          </button>

          {/* Icons */}
          <button
            onClick={() => navigate("/cart")}
            className="relative text-gray-700 hover:text-black transition"
            title="Go to Cart"
          >
            <FaShoppingCart size={22} />
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                {cartItemCount}
              </span>
            )}
          </button>

          <button className="text-gray-700 hover:text-black transition" title="Wishlist">
            <FaHeart size={22} />
          </button>

          <button className="text-gray-700 hover:text-black transition" title="Account">
            <FaUser size={22} />
          </button>
        </nav>

      </div>

      {/* Filter Panel */}
      {showPanel && (
        <div className="absolute top-20 right-6 z-50">
          <FilterPanel
            onClose={() => setShowPanel(false)}
            onFilterChange={onFilterChange}
          />
        </div>
      )}
    </header>
  );
}

export default Header;
