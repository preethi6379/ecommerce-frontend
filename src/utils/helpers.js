/**
 * Format price to currency string
 */
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
};

/**
 * Calculate time remaining until target date
 */
export const getTimeRemaining = (targetTime) => {
  const total = targetTime - Date.now();
  
  if (total <= 0) {
    return { hours: 0, minutes: 0, seconds: 0, expired: true };
  }

  const seconds = Math.floor((total / 1000) % 60);
  const minutes = Math.floor((total / 1000 / 60) % 60);
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);

  return { hours, minutes, seconds, expired: false };
};

/**
 * Debounce function for search and filter inputs
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Generate personalized greeting based on time and user behavior
 */
export const getPersonalizedGreeting = (itemsInCart, hasRecentlyViewed) => {
  const hour = new Date().getHours();
  let timeGreeting = '';

  if (hour < 12) {
    timeGreeting = 'Good morning';
  } else if (hour < 18) {
    timeGreeting = 'Good afternoon';
  } else {
    timeGreeting = 'Good evening';
  }

  if (itemsInCart > 0) {
    return `${timeGreeting}! You have ${itemsInCart} item${itemsInCart > 1 ? 's' : ''} in your cart.`;
  }

  if (hasRecentlyViewed) {
    return `${timeGreeting}! Welcome back. Check out what's new.`;
  }

  return `${timeGreeting}! Discover something amazing today.`;
};
