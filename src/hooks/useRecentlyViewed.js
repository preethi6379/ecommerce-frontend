import { useState, useEffect } from 'react';

/**
 * Custom hook for tracking recently viewed products
 * Stores product IDs in localStorage for personalization
 */
export const useRecentlyViewed = () => {
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const MAX_RECENT_ITEMS = 8;

  // Load recently viewed from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentlyViewed');
    if (saved) {
      try {
        setRecentlyViewed(JSON.parse(saved));
      } catch (error) {
        console.error('Error loading recently viewed:', error);
        localStorage.removeItem('recentlyViewed');
      }
    }
  }, []);

  // Save to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  // Add product to recently viewed (at the beginning)
  const addToRecentlyViewed = (productId) => {
    setRecentlyViewed((prev) => {
      // Remove if already exists
      const filtered = prev.filter((id) => id !== productId);
      // Add to beginning and limit to MAX_RECENT_ITEMS
      return [productId, ...filtered].slice(0, MAX_RECENT_ITEMS);
    });
  };

  return {
    recentlyViewed,
    addToRecentlyViewed,
  };
};
