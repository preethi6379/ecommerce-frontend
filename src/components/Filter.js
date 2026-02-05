import React, { useState } from 'react';
import './Filter.css';

/**
 * Filter Component
 * - Category filter
 * - Price range filter
 * - Rating filter
 * - Clear filters button
 */
const Filter = ({ onFilterChange, categories }) => {
  const [filters, setFilters] = useState({
    category: 'All',
    minPrice: 0,
    maxPrice: 500,
    minRating: 0,
  });

  const [isOpen, setIsOpen] = useState(false);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleClearFilters = () => {
    const defaultFilters = {
      category: 'All',
      minPrice: 0,
      maxPrice: 500,
      minRating: 0,
    };
    setFilters(defaultFilters);
    onFilterChange(defaultFilters);
  };

  const hasActiveFilters = 
    filters.category !== 'All' || 
    filters.minPrice > 0 || 
    filters.maxPrice < 500 || 
    filters.minRating > 0;

  return (
    <>
      {/* Mobile Filter Toggle */}
      <button 
        className="filter-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle filters"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
          <path d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"/>
        </svg>
        Filters
        {hasActiveFilters && <span className="filter-badge"></span>}
      </button>

      {/* Filter Panel */}
      <aside className={`filter-panel ${isOpen ? 'open' : ''}`}>
        <div className="filter-header">
          <h3>Filters</h3>
          {hasActiveFilters && (
            <button 
              className="clear-filters"
              onClick={handleClearFilters}
            >
              Clear All
            </button>
          )}
        </div>

        {/* Category Filter */}
        <div className="filter-section">
          <h4 className="filter-title">Category</h4>
          <div className="filter-options">
            <button
              className={`filter-option ${filters.category === 'All' ? 'active' : ''}`}
              onClick={() => handleFilterChange('category', 'All')}
            >
              All Products
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                className={`filter-option ${filters.category === category.name ? 'active' : ''}`}
                onClick={() => handleFilterChange('category', category.name)}
              >
                <span className="option-icon">{category.icon}</span>
                {category.name}
                <span className="option-count">{category.count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Price Range Filter */}
        <div className="filter-section">
          <h4 className="filter-title">Price Range</h4>
          <div className="price-inputs">
            <div className="price-input-group">
              <label htmlFor="minPrice">Min</label>
              <input
                id="minPrice"
                type="number"
                min="0"
                max={filters.maxPrice}
                value={filters.minPrice}
                onChange={(e) => handleFilterChange('minPrice', parseInt(e.target.value) || 0)}
                className="price-input"
              />
            </div>
            <span className="price-separator">-</span>
            <div className="price-input-group">
              <label htmlFor="maxPrice">Max</label>
              <input
                id="maxPrice"
                type="number"
                min={filters.minPrice}
                max="500"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', parseInt(e.target.value) || 500)}
                className="price-input"
              />
            </div>
          </div>

          <div className="price-slider">
            <input
              type="range"
              min="0"
              max="500"
              step="10"
              value={filters.maxPrice}
              onChange={(e) => handleFilterChange('maxPrice', parseInt(e.target.value))}
              className="slider"
              aria-label="Maximum price"
            />
            <div className="slider-labels">
              <span>$0</span>
              <span>$500+</span>
            </div>
          </div>
        </div>

        {/* Rating Filter */}
        <div className="filter-section">
          <h4 className="filter-title">Minimum Rating</h4>
          <div className="rating-options">
            {[4, 3, 2, 1, 0].map((rating) => (
              <button
                key={rating}
                className={`rating-option ${filters.minRating === rating ? 'active' : ''}`}
                onClick={() => handleFilterChange('minRating', rating)}
              >
                {rating > 0 ? (
                  <>
                    {[...Array(rating)].map((_, i) => (
                      <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M8 0L9.79545 5.52786H15.6085L10.9065 8.94427L12.7019 14.4721L8 11.0557L3.29806 14.4721L5.09351 8.94427L0.391548 5.52786H6.20455L8 0Z"/>
                      </svg>
                    ))}
                    <span className="rating-text">& Up</span>
                  </>
                ) : (
                  <span className="rating-text">All Ratings</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="filter-overlay"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Filter;
