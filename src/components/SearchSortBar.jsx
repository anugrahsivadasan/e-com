import React, { useState } from 'react'
import FilterPanel from './FilterPanel'

function SearchSortBar({ onFilterChange }) {
  const [showPanel, setShowPanel] = useState(false)

  const togglePanel = () => setShowPanel(!showPanel)

  return (
    <div className="relative z-50">
     <button
  onClick={togglePanel}
  className="bg-gray-500 text-white px-6 py-3 rounded-xl shadow hover:scale-105 transition duration-200"
>
  Filters
</button>

      {showPanel && (
        <div className="absolute top-14 right-0">
          <FilterPanel
            onClose={() => setShowPanel(false)}
            onFilterChange={onFilterChange}
          />
        </div>
      )}
    </div>
  )
}

export default SearchSortBar
