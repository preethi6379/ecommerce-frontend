import React, { useState, useEffect, useMemo, useCallback } from 'react';
import ProductCard from '../components/ProductCard';
import Filter from '../components/Filter';
import DealOfTheDay from '../components/DealOfTheDay';
import { products, categories, dealOfTheDay } from '../data/products';
import './Home.css';

/**
 * Home Page Component
 * - Hero banner with CTAs
 * - Category navigation
 * - Deal of the Day section
 * - Featured products
 * - Recently viewed products
 * - Product filtering and search
 */
const Home = ({ 
  onAddToCart, 
  searchQuery, 
  selectedCategory,
  onToggleWishlist,
  isInWishlist,
  recentlyViewed,
  onProductView 
}) => {
  const [filters, setFilters] = useState({
    category: 'All',
    minPrice: 0,
    maxPrice: 500,
    minRating: 0,
  });

  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading for skeleton screens
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // Sync category from header with filter
  useEffect(() => {
    if (selectedCategory) {
      setFilters(prev => ({ ...prev, category: selectedCategory }));
    }
  }, [selectedCategory]);

  // Filter products based on all criteria
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Search query
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }

      // Category filter
      if (filters.category !== 'All' && product.category !== filters.category) {
        return false;
      }

      // Price range
      if (product.price < filters.minPrice || product.price > filters.maxPrice) {
        return false;
      }

      // Rating filter
      if (product.rating < filters.minRating) {
        return false;
      }

      return true;
    });
  }, [searchQuery, filters]);

  // Get featured products
  const featuredProducts = useMemo(() => {
    return products.filter(p => p.featured).slice(0, 6);
  }, []);

  // Get recently viewed products
  const recentlyViewedProducts = useMemo(() => {
    return products.filter(p => recentlyViewed.includes(p.id)).slice(0, 4);
  }, [recentlyViewed]);

  // Get deal product
  const dealProduct = products.find(p => p.id === dealOfTheDay.productId);

  // Handle filter change
  const handleFilterChange = useCallback((newFilters) => {
    setFilters(newFilters);
  }, []);

  return (
    <div className="home-page">
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title fade-in-up">
              Discover Your
              <span className="hero-accent"> Perfect Style</span>
            </h1>
            <p className="hero-description fade-in-up" style={{ animationDelay: '0.1s' }}>
              Curated collection of premium products designed for the modern lifestyle.
              Quality, elegance, and innovation in every selection.
            </p>
            <div className="hero-actions fade-in-up" style={{ animationDelay: '0.2s' }}>
              <button 
                className="cta-button primary"
                onClick={() => document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' })}
              >
                Shop Now
              </button>
              <button 
                className="cta-button secondary"
                onClick={() => document.getElementById('deal-section').scrollIntoView({ behavior: 'smooth' })}
              >
                View Deals
              </button>
            </div>
          </div>
          <div className="hero-image fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="hero-image-placeholder">
              <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="200" cy="200" r="150" fill="url(#gradient1)" opacity="0.3"/>
                <circle cx="200" cy="200" r="100" fill="url(#gradient2)" opacity="0.5"/>
                <defs>
                  <radialGradient id="gradient1">
                    <stop offset="0%" stopColor="#d4af37"/>
                    <stop offset="100%" stopColor="#c9a961"/>
                  </radialGradient>
                  <radialGradient id="gradient2">
                    <stop offset="0%" stopColor="#c9a961"/>
                    <stop offset="100%" stopColor="#d4af37"/>
                  </radialGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Category Pills */}
      <section className="category-section">
        <div className="container">
          <div className="category-pills">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`category-pill ${filters.category === category.name ? 'active' : ''}`}
                onClick={() => setFilters(prev => ({ ...prev, category: category.name }))}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
                <span className="category-count">{category.count}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Deal of the Day */}
      {dealProduct && (
        <div className="container" id="deal-section">
          <DealOfTheDay
            product={dealProduct}
            discount={dealOfTheDay.discount}
            endTime={dealOfTheDay.endTime}
            onAddToCart={onAddToCart}
          />
        </div>
      )}

      {/* Featured Products */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          <p className="section-subtitle">Handpicked selections for discerning tastes</p>
          
          <div className="products-grid">
            {isLoading ? (
              [...Array(6)].map((_, i) => (
                <div key={i} className="product-skeleton">
                  <div className="skeleton skeleton-image"></div>
                  <div className="skeleton-content">
                    <div className="skeleton skeleton-text"></div>
                    <div className="skeleton skeleton-title"></div>
                    <div className="skeleton skeleton-text"></div>
                  </div>
                </div>
              ))
            ) : (
              featuredProducts.map((product, index) => (
                <div 
                  key={product.id}
                  className="fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ProductCard
                    product={product}
                    onAddToCart={onAddToCart}
                    onToggleWishlist={onToggleWishlist}
                    isInWishlist={isInWishlist(product.id)}
                    onProductClick={onProductView}
                  />
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* All Products with Filters */}
      <section className="section" id="products-section">
        <div className="container">
          <h2 className="section-title">All Products</h2>
          <p className="section-subtitle">
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>

          <div className="products-layout">
            {/* Filter Sidebar */}
            <Filter 
              onFilterChange={handleFilterChange}
              categories={categories}
            />

            {/* Products Grid */}
            <div className="products-content">
              {filteredProducts.length > 0 ? (
                <div className="products-grid">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={onAddToCart}
                      onToggleWishlist={onToggleWishlist}
                      isInWishlist={isInWishlist(product.id)}
                      onProductClick={onProductView}
                    />
                  ))}
                </div>
              ) : (
                <div className="no-results">
                  <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="60" cy="60" r="40" stroke="#e5e5e5" strokeWidth="4"/>
                    <path d="M40 60L55 75L80 45" stroke="#e5e5e5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <h3>No products found</h3>
                  <p>Try adjusting your filters or search query</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Recently Viewed */}
      {recentlyViewedProducts.length > 0 && (
        <section className="section recently-viewed-section">
          <div className="container">
            <h2 className="section-title">Recently Viewed</h2>
            <p className="section-subtitle">Pick up where you left off</p>
            
            <div className="products-grid">
              {recentlyViewedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onToggleWishlist={onToggleWishlist}
                  isInWishlist={isInWishlist(product.id)}
                  onProductClick={onProductView}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
