import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Home from './pages/Home';
import Checkout from './pages/Checkout';
import { useCart } from './hooks/useCart';
import { useWishlist } from './hooks/useWishlist';
import { useRecentlyViewed } from './hooks/useRecentlyViewed';
import { getPersonalizedGreeting } from './utils/helpers';
import { categories } from './data/products';
import './styles/global.css';

/**
 * Main App Component
 * - Manages application state and routing
 * - Coordinates between different pages and components
 * - Handles cart, wishlist, and recently viewed functionality
 */
function App() {
  // State management
  const [currentPage, setCurrentPage] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  // Custom hooks
  const {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalItems,
    getTotalPrice,
  } = useCart();

  const { wishlist, toggleWishlist, isInWishlist } = useWishlist();
  const { recentlyViewed, addToRecentlyViewed } = useRecentlyViewed();

  // Handle search
  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  // Handle category selection
  const handleCategorySelect = useCallback((category) => {
    setSelectedCategory(category);
    setCurrentPage('home');
    // Scroll to products section
    setTimeout(() => {
      document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, []);

  // Handle add to cart with feedback
  const handleAddToCart = useCallback((product) => {
    addToCart(product);
  }, [addToCart]);

  // Handle product view (for recently viewed)
  const handleProductView = useCallback((productId) => {
    addToRecentlyViewed(productId);
  }, [addToRecentlyViewed]);

  // Handle cart toggle
  const handleCartToggle = useCallback(() => {
    setIsCartOpen(prev => !prev);
  }, []);

  // Handle checkout navigation
  const handleCheckout = useCallback(() => {
    setIsCartOpen(false);
    setCurrentPage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Handle order completion
  const handleOrderComplete = useCallback((details) => {
    setOrderDetails(details);
    setOrderConfirmed(true);
    clearCart();
    setCurrentPage('home');
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  }, [clearCart]);

  // Handle back to shopping
  const handleBackToShopping = useCallback(() => {
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Get personalized greeting
  const greeting = getPersonalizedGreeting(getTotalItems(), recentlyViewed.length > 0);

  return (
    <div className="app">
      {/* Header */}
      <Header
        cartItemCount={getTotalItems()}
        onSearch={handleSearch}
        onCategorySelect={handleCategorySelect}
        onCartClick={handleCartToggle}
        categories={categories}
      />

      {/* Order Confirmation Message */}
      {orderConfirmed && orderDetails && (
        <div className="order-confirmation fade-in">
          <div className="confirmation-content container">
            <div className="confirmation-icon">
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="30" cy="30" r="28" stroke="#10b981" strokeWidth="4"/>
                <path d="M18 30L26 38L42 22" stroke="#10b981" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="confirmation-text">
              <h2>Order Placed Successfully!</h2>
              <p>
                Order #{orderDetails.orderNumber} | Total: ${orderDetails.total.toFixed(2)}
              </p>
              <p className="confirmation-note">
                This is a demo - no actual payment was processed
              </p>
            </div>
            <button 
              className="close-confirmation"
              onClick={() => setOrderConfirmed(false)}
              aria-label="Close confirmation"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Personalized Greeting */}
      {currentPage === 'home' && (
        <div className="personalized-greeting fade-in">
          <div className="container">
            <p>{greeting}</p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main>
        {currentPage === 'home' && (
          <Home
            onAddToCart={handleAddToCart}
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            onToggleWishlist={toggleWishlist}
            isInWishlist={isInWishlist}
            recentlyViewed={recentlyViewed}
            onProductView={handleProductView}
          />
        )}

        {currentPage === 'checkout' && (
          <Checkout
            cart={cart}
            onBackToShopping={handleBackToShopping}
            onOrderComplete={handleOrderComplete}
          />
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Cart Sidebar */}
      {isCartOpen && (
        <Cart
          cart={cart}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeFromCart}
          onClose={handleCartToggle}
          onCheckout={handleCheckout}
        />
      )}
    </div>
  );
}

export default App;
