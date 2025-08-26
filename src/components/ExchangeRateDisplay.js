import React from 'react';
import './ExchangeRateDisplay.css';

const ExchangeRateDisplay = ({ fromCurrency, toCurrency, exchangeRate, isLoading = false }) => {
  if (isLoading) {
    return (
      <div className="exchange-rate-display">
        <div className="exchange-rate-label">Rate:</div>
        <div className="exchange-rate-value loading">
          <div className="loading-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    );
  }

  if (!fromCurrency || !toCurrency || !exchangeRate) {
    return (
      <div className="exchange-rate-display">
        <div className="exchange-rate-label">Rate:</div>
        <div className="exchange-rate-value">--</div>
      </div>
    );
  }

  const formatExchangeRate = (rate) => {
    if (rate >= 1) {
      return rate.toFixed(6);
    } else if (rate >= 0.001) {
      return rate.toFixed(8);
    } else {
      return rate.toExponential(4);
    }
  };

  return (
    <div className="exchange-rate-display">
      <div className="exchange-rate-label">Rate:</div>
      <div className="exchange-rate-value">
        {fromCurrency.symbol} 1.00 - {toCurrency.symbol} {formatExchangeRate(exchangeRate)}
      </div>
    </div>
  );
};

export default ExchangeRateDisplay;

