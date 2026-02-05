import React, { useState } from 'react';
import './Header.css';

/**
 * Header Component
 * - Logo and branding
 * - Search functionality
 * - Navigation menu
 * - Cart icon with item count
 * - Mobile responsive with hamburger menu
 */
const Header = ({ 
  cartItemCount, 
  onSearch, 
  onCategorySelect, 
  onCartClick,
  categories 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  const handleCategoryClick = (category) => {
    onCategorySelect(category);
    setMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="header" role="banner">
      <div className="header-container container">
        {/* Logo */}
        <div className="header-logo">
          <h1 className="logo-text">ÉLITE</h1>
          <span className="logo-tagline">Curated Excellence</span>
        </div>

        {/* Search Bar - Desktop */}
        <div className="header-search">
          <input
            type="search"
            className="search-input"
            placeholder="Search products..."
            value={searchQuery}
            onChange={handleSearchChange}
            aria-label="Search products"
          />
          <button className="search-button" aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M19 19L14.65 14.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Navigation - Desktop */}
        <nav className="header-nav" aria-label="Main navigation">
          <button 
            className="nav-item"
            onClick={() => handleCategoryClick('All')}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              className="nav-item"
              onClick={() => handleCategoryClick(category.name)}
            >
              <span className="nav-icon">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="header-actions">
          <button 
            className="icon-button"
            onClick={onCartClick}
            aria-label={`Shopping cart with ${cartItemCount} items`}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 2L7.17 4H3C1.9 4 1 4.9 1 6V20C1 21.1 1.9 22 3 22H21C22.1 22 23 21.1 23 20V6C23 4.9 22.1 4 21 4H16.83L15 2H9ZM12 17C9.24 17 7 14.76 7 12C7 9.24 9.24 7 12 7C14.76 7 17 9.24 17 12C17 14.76 14.76 17 12 17Z" fill="currentColor"/>
            </svg>
            {cartItemCount > 0 && (
              <span className="cart-badge">{cartItemCount}</span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-menu-toggle"
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className={`hamburger ${mobileMenuOpen ? 'active' : ''}`}></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu fade-in-up">
          {/* Mobile Search */}
          <div className="mobile-search">
            <input
              type="search"
              className="search-input"
              placeholder="Search products..."
              value={searchQuery}
              onChange={handleSearchChange}
              aria-label="Search products"
            />
          </div>

          {/* Mobile Navigation */}
          <nav className="mobile-nav" aria-label="Mobile navigation">
            <button 
              className="mobile-nav-item"
              onClick={() => handleCategoryClick('All')}
            >
              All Products
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                className="mobile-nav-item"
                onClick={() => handleCategoryClick(category.name)}
              >
                <span className="nav-icon">{category.icon}</span>
                {category.name}
                <span className="category-count">{category.count}</span>
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
