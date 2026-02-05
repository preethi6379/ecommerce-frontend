import React, { useState } from 'react';
import { formatPrice } from '../utils/helpers';
import './ProductCard.css';

/**
 * ProductCard Component
 * - Product image with lazy loading
 * - Product details (name, price, rating)
 * - Add to Cart button with animation
 * - Wishlist toggle
 * - Hover effects and micro-interactions
 */
const ProductCard = ({ 
  product, 
  onAddToCart, 
  onToggleWishlist, 
  isInWishlist,
  onProductClick 
}) => {
  const [addedToCart, setAddedToCart] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    onAddToCart(product);
    
    // Show feedback animation
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleToggleWishlist = (e) => {
    e.stopPropagation();
    onToggleWishlist(product.id);
  };

  const handleProductClick = () => {
    if (onProductClick) {
      onProductClick(product.id);
    }
  };

  // Generate star rating
  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(product.rating);
    const hasHalfStar = product.rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <svg key={`star-${i}`} width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
          <path d="M7 0L8.5716 5.0791H14L9.4142 8.3418L10.9858 13.4209L7 10.1582L3.0142 13.4209L4.5858 8.3418L0 5.0791H5.4284L7 0Z"/>
        </svg>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <svg key="star-half" width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
          <defs>
            <linearGradient id="half">
              <stop offset="50%" stopColor="currentColor"/>
              <stop offset="50%" stopColor="#e5e5e5"/>
            </linearGradient>
          </defs>
          <path fill="url(#half)" d="M7 0L8.5716 5.0791H14L9.4142 8.3418L10.9858 13.4209L7 10.1582L3.0142 13.4209L4.5858 8.3418L0 5.0791H5.4284L7 0Z"/>
        </svg>
      );
    }

    return stars;
  };

  return (
    <article 
      className="product-card hover-lift"
      onClick={handleProductClick}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => e.key === 'Enter' && handleProductClick()}
      aria-label={`View ${product.name}`}
    >
      {/* Image Container */}
      <div className="product-image-container">
        {!imageLoaded && (
          <div className="skeleton skeleton-image"></div>
        )}
        <img
          src={product.image}
          alt={product.name}
          className={`product-image ${imageLoaded ? 'loaded' : ''}`}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Wishlist Button */}
        <button
          className={`wishlist-button ${isInWishlist ? 'active' : ''}`}
          onClick={handleToggleWishlist}
          aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill={isInWishlist ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <path d="M10 18.35L8.55 17.03C3.4 12.36 0 9.27 0 5.5C0 2.41 2.42 0 5.5 0C7.24 0 8.91 0.81 10 2.08C11.09 0.81 12.76 0 14.5 0C17.58 0 20 2.41 20 5.5C20 9.27 16.6 12.36 11.45 17.03L10 18.35Z"/>
          </svg>
        </button>

        {/* Stock Badge */}
        {!product.inStock && (
          <span className="stock-badge">Out of Stock</span>
        )}
      </div>

      {/* Product Info */}
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h3 className="product-name">{product.name}</h3>
        
        {/* Rating */}
        <div className="product-rating">
          <div className="stars" aria-label={`Rating: ${product.rating} out of 5 stars`}>
            {renderStars()}
          </div>
          <span className="review-count">({product.reviews})</span>
        </div>

        {/* Price and Action */}
        <div className="product-footer">
          <div className="product-price">{formatPrice(product.price)}</div>
          <button
            className={`add-to-cart-button ${addedToCart ? 'added' : ''} ${!product.inStock ? 'disabled' : ''}`}
            onClick={handleAddToCart}
            disabled={!product.inStock}
            aria-label="Add to cart"
          >
            {addedToCart ? (
              <>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.5 4L6 11.5L2.5 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Added!
              </>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 1L4 4H1C0.447715 4 0 4.44772 0 5V16C0 16.5523 0.447715 17 1 17H17C17.5523 17 18 16.5523 18 16V5C18 4.44772 17.5523 4 17 4H14L12 1H6Z" fill="white"/>
                  <circle cx="9" cy="10" r="3" fill="currentColor"/>
                </svg>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
