import React from 'react'

function FilterPanel({ onClose, onFilterChange }) {
  return (
    <div className="flex flex-col gap-5 bg-white p-6 rounded-2xl shadow-2xl w-72 border border-gray-200">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">Filter Options</h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-red-500 transition duration-200"
        >
          ✖
        </button>
      </div>

      {/* Category Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Category
        </label>
        <select
          onChange={(e) => onFilterChange('category', e.target.value)}
          className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="">All</option>
          <option value="Electronics">Electronics</option>
          <option value="Men's Clothing">Men's Clothing</option>
          <option value="Bags">Bags</option>
          <option value="Jewellery">Jewellery</option>
        </select>
      </div>

      {/* Price Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Price Range
        </label>
        <select
          onChange={(e) => onFilterChange('price', e.target.value)}
          className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="">All</option>
          <option value="0-1000">₹0 - ₹1000</option>
          <option value="1001-3000">₹1001 - ₹3000</option>
          <option value="3001-6000">₹3001 - ₹6000</option>
        </select>
      </div>

      {/* Rating Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Rating
        </label>
        <select
          onChange={(e) => onFilterChange('rating', e.target.value)}
          className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="">All</option>
          <option value="4">4★ & up</option>
          <option value="3">3★ & up</option>
        </select>
      </div>
      {/* sorting filter */}
<div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Sorting
        </label>
        <select
          onChange={(e) => onFilterChange('sort', e.target.value)}
          className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="">None</option>
          <option value="low-to-high">Low to high</option>
          <option value="high-to-low">High to low</option>
        </select>
      </div>

    </div>
  )
}

export default FilterPanel
