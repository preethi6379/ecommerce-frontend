import React, { useState, useEffect } from 'react';
import { formatPrice, getTimeRemaining } from '../utils/helpers';
import './DealOfTheDay.css';

/**
 * Deal of the Day Component
 * - Featured product with special discount
 * - Countdown timer showing time remaining
 * - Automatically updates every second
 */
const DealOfTheDay = ({ product, discount, endTime, onAddToCart }) => {
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining(endTime));

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = getTimeRemaining(endTime);
      setTimeLeft(remaining);

      if (remaining.expired) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [endTime]);

  if (!product || timeLeft.expired) {
    return null;
  }

  const discountedPrice = product.price * (1 - discount / 100);
  const savings = product.price - discountedPrice;

  return (
    <section className="deal-of-day">
      <div className="deal-container">
        <div className="deal-badge">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
          </svg>
          Deal of the Day
        </div>

        <div className="deal-content">
          <div className="deal-image-container">
            <img 
              src={product.image} 
              alt={product.name}
              className="deal-image"
            />
            <div className="discount-badge">
              {discount}% OFF
            </div>
          </div>

          <div className="deal-info">
            <h2 className="deal-title">{product.name}</h2>
            <p className="deal-description">{product.description}</p>

            <div className="deal-pricing">
              <div className="price-group">
                <span className="original-price">{formatPrice(product.price)}</span>
                <span className="deal-price">{formatPrice(discountedPrice)}</span>
              </div>
              <div className="savings">
                Save {formatPrice(savings)}
              </div>
            </div>

            <div className="deal-countdown">
              <div className="countdown-label">Offer ends in:</div>
              <div className="countdown-timer">
                <div className="time-unit">
                  <div className="time-value">{String(timeLeft.hours).padStart(2, '0')}</div>
                  <div className="time-label">Hours</div>
                </div>
                <div className="time-separator">:</div>
                <div className="time-unit">
                  <div className="time-value">{String(timeLeft.minutes).padStart(2, '0')}</div>
                  <div className="time-label">Minutes</div>
                </div>
                <div className="time-separator">:</div>
                <div className="time-unit">
                  <div className="time-value">{String(timeLeft.seconds).padStart(2, '0')}</div>
                  <div className="time-label">Seconds</div>
                </div>
              </div>
            </div>

            <button 
              className="deal-button"
              onClick={() => onAddToCart(product)}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 1L4 4H1C0.447715 4 0 4.44772 0 5V16C0 16.5523 0.447715 17 1 17H19C19.5523 17 20 16.5523 20 16V5C20 4.44772 19.5523 4 19 4H16L14 1H6Z" fill="white"/>
                <circle cx="10" cy="10" r="3" fill="currentColor"/>
              </svg>
              Add to Cart - Save {discount}%
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DealOfTheDay;
