import React, { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import FilterToggle from './components/SearchSortBar'
import ProductCard from './components/ProductCard'
import { Routes, Route } from "react-router-dom";
import ProductDetails from './components/ProductDetails'
import Cart from './components/Cart'
import products from './data/products.json'
import Icons from './components/Icons'
import Brand from './components/Brands'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedPrice, setSelectedPrice] = useState('')
  const [selectedRating, setSelectedRating] = useState('')
  const [sortOrder, setSortOrder] = useState('')

  const handleFilterChange = (type, value) => {
    if (type === 'category') setSelectedCategory(value)
    if (type === 'price') setSelectedPrice(value)
    if (type === 'rating') setSelectedRating(value)
    if (type === 'sort') setSortOrder(value)
    if (type === 'search') setSearchTerm(value)
  }

  const filteredProducts = products.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesCategory = selectedCategory
      ? item.category === selectedCategory
      : true

    const matchesPrice = (() => {
      if (!selectedPrice) return true
      const [min, max] = selectedPrice.split('-').map(Number)
      return item.price >= min && item.price <= max
    })()

    const matchesRating = selectedRating
      ? item.rating >= parseFloat(selectedRating)
      : true

    return matchesSearch && matchesCategory && matchesPrice && matchesRating 
  })
  .sort((a,b)=> {
    if (sortOrder === 'low-to-high') return a.price - b.price
    if (sortOrder === 'high-to-low') return b.price - a.price
    return 0
  })

  return (
    <div className="flex flex-col min-h-screen">
      <Header 
        searchTerm={searchTerm} 
        onSearchChange={(value) => handleFilterChange('search', value)}
        onFilterChange={handleFilterChange}
      />

      <Routes>
        <Route
          path="/"
          element={
            <main className="flex-grow">
              {/* Search + Filter in main is optional now, since Header has it */}
              <Icons />

              {/* Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6 px-6">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((item) => (
                    <ProductCard key={item.id} item={item} />
                  ))
                ) : (
                  <p className="text-gray-500 col-span-full text-center">
                    No products found.
                  </p>
                )}
              </div>
            </main>
          }
        />

        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>

      <Brand />
      <Footer />
    </div>
  );
}

export default App
