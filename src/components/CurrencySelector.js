import React, { useState, useRef, useEffect } from 'react';
import { cryptocurrencies } from '../data/cryptocurrencies';
import './CurrencySelector.css';

const CurrencySelector = ({ 
  selectedCurrency, 
  onCurrencyChange, 
  disabled = false,
  showBalance = true,
  balance = 0,
  inputValue = '',
  onInputChange = null,
  isReadOnly = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCurrencySelect = (currency) => {
    onCurrencyChange(currency);
    setIsOpen(false);
    setSearchTerm('');
  };

  const handleInputChange = (value) => {
    if (onInputChange) {
      // Only allow valid numbers and decimal points
      if (value === '' || /^\d*\.?\d*$/.test(value)) {
        onInputChange(value);
      }
    }
  };

  const filteredCurrencies = cryptocurrencies.filter(currency =>
    currency.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
    currency.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedCrypto = cryptocurrencies.find(c => c.symbol === selectedCurrency);

  return (
    <div className="currency-selector" ref={dropdownRef}>
      <div className="currency-input-container">
        <div 
          className="currency-selector-trigger"
          onClick={() => !disabled && setIsOpen(!isOpen)}
        >
          <div className="currency-icon" style={{ backgroundColor: selectedCrypto?.color }}>
            {selectedCrypto?.image ? (
              <img 
                src={selectedCrypto.image} 
                alt={selectedCrypto.symbol}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
            ) : null}
            <div className="currency-fallback" style={{ display: selectedCrypto?.image ? 'none' : 'flex' }}>
              {selectedCrypto?.symbol?.charAt(0)}
            </div>
          </div>
          <span className="currency-symbol">{selectedCrypto?.symbol}</span>
          <svg 
            className={`dropdown-arrow ${isOpen ? 'open' : ''}`} 
            width="12" 
            height="12" 
            viewBox="0 0 12 12"
            fill="none"
          >
            <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        
        {onInputChange && (
          <div className="currency-input-wrapper">
            {showBalance && (
              <div className="available-balance">
                Available: {selectedCrypto?.symbol} {balance.toFixed(8)}
              </div>
            )}
            <input
              type="text"
              className="currency-input"
              value={inputValue}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder="0.00"
              readOnly={isReadOnly}
              step="any"
            />
          </div>
        )}
      </div>

      {isOpen && (
        <div className="currency-dropdown">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search currencies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="currency-search"
              autoFocus
            />
          </div>
          
          <div className="currency-list">
            {filteredCurrencies.map((currency) => (
              <div
                key={currency.symbol}
                className={`currency-option ${currency.symbol === selectedCurrency ? 'selected' : ''}`}
                onClick={() => handleCurrencySelect(currency)}
              >
                <div className="currency-icon" style={{ backgroundColor: currency.color }}>
                  {currency.image ? (
                    <img 
                      src={currency.image} 
                      alt={currency.symbol}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <div className="currency-fallback" style={{ display: currency.image ? 'none' : 'flex' }}>
                    {currency.symbol.charAt(0)}
                  </div>
                </div>
                <div className="currency-info">
                  <span className="currency-symbol">{currency.symbol}</span>
                  <span className="currency-name">{currency.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CurrencySelector;
