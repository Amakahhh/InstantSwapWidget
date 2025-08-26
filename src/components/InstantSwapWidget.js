import React, { useState, useEffect, useCallback } from 'react';
import CurrencySelector from './CurrencySelector';
import SwapDirectionButton from './SwapDirectionButton';
import PercentageButtons from './PercentageButtons';
import InfoBox from './InfoBox';
import { cryptoService } from '../services/cryptoService';
import { cryptocurrencies } from '../data/cryptocurrencies';
import './InstantSwapWidget.css';

const InstantSwapWidget = () => {
  const [fromCurrency, setFromCurrency] = useState(cryptocurrencies[0]); // USDT
  const [toCurrency, setToCurrency] = useState(cryptocurrencies[1]); // BTC
  const [fromAmount, setFromAmount] = useState('0.00');
  const [toAmount, setToAmount] = useState('0.00');
  const [exchangeRate, setExchangeRate] = useState(0.0000084794497990); // Initial rate from image
  const [isLoading, setIsLoading] = useState(false);
  const [isRateLoading, setIsRateLoading] = useState(false);
  const [userBalances, setUserBalances] = useState({
    USDT: 112.0888465432,
    BTC: 0.00123456,
    ETH: 2.5,
    BNB: 15.8,
    SOL: 45.2
  });

  // Fetch initial exchange rate
  const fetchExchangeRate = useCallback(async () => {
    if (fromCurrency?.symbol === toCurrency?.symbol) {
      setExchangeRate(1);
      setIsRateLoading(false);
      return;
    }

    setIsRateLoading(true);
    try {
      const rate = await cryptoService.getExchangeRate(fromCurrency.symbol, toCurrency.symbol);
      setExchangeRate(rate);
    } catch (error) {
      console.error('Error fetching exchange rate:', error);
      // Use fallback rate
      setExchangeRate(cryptoService.getFallbackExchangeRate(fromCurrency.symbol, toCurrency.symbol));
    } finally {
      setIsRateLoading(false);
    }
  }, [fromCurrency, toCurrency]);

  useEffect(() => {
    fetchExchangeRate();
  }, [fetchExchangeRate]);

  // Calculate to amount when from amount or exchange rate changes
  useEffect(() => {
    if (exchangeRate && fromAmount && !isNaN(fromAmount) && parseFloat(fromAmount) > 0) {
      const calculatedAmount = parseFloat(fromAmount) * exchangeRate;
      setToAmount(calculatedAmount.toFixed(8));
    } else {
      setToAmount('0.00');
    }
  }, [fromAmount, exchangeRate]);

  const handleSwapDirection = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setFromAmount('0.00');
    setToAmount('0.00');
  };

  const handleFromCurrencyChange = (currency) => {
    setFromCurrency(currency);
    setFromAmount('0.00');
    setToAmount('0.00');
  };

  const handleToCurrencyChange = (currency) => {
    setToCurrency(currency);
    setToAmount('0.00');
  };

  const handleFromAmountChange = (value) => {
    setFromAmount(value);
  };

  const handlePercentageSelect = (percentage) => {
    const availableBalance = userBalances[fromCurrency.symbol] || 0;
    let amount;
    
    if (percentage === 100) {
      amount = availableBalance;
    } else {
      amount = (availableBalance * percentage) / 100;
    }
    
    setFromAmount(amount.toFixed(6));
  };

  const handleContinue = () => {
    if (parseFloat(fromAmount) > 0 && parseFloat(toAmount) > 0) {
      // Here you would typically call your backend API to execute the swap
      console.log('Executing swap:', {
        from: { currency: fromCurrency.symbol, amount: fromAmount },
        to: { currency: toCurrency.symbol, amount: toAmount },
        rate: exchangeRate
      });
      
      // Simulate API call
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        alert('Swap executed successfully!');
      }, 2000);
    }
  };

  const getCurrentBalance = (currencySymbol) => {
    return userBalances[currencySymbol] || 0;
  };

  return (
    <div className="instant-swap-widget">
      <h1 className="widget-title">Instant Swap</h1>
      
      <InfoBox />
      
      <div className="swap-section">
        <label className="swap-label">From</label>
        <CurrencySelector
          selectedCurrency={fromCurrency.symbol}
          onCurrencyChange={handleFromCurrencyChange}
          balance={getCurrentBalance(fromCurrency.symbol)}
          inputValue={fromAmount}
          onInputChange={handleFromAmountChange}
          showBalance={true}
        />
      </div>

      <div className="swap-direction-container">
        <SwapDirectionButton onClick={handleSwapDirection} />
      </div>

      <div className="swap-section">
        <label className="swap-label">To</label>
        <CurrencySelector
          selectedCurrency={toCurrency.symbol}
          onCurrencyChange={handleToCurrencyChange}
          balance={getCurrentBalance(toCurrency.symbol)}
          inputValue={toAmount}
          onInputChange={() => {}} // Empty function to ensure input field renders
          isReadOnly={true}
          showBalance={false}
        />
      </div>

      <PercentageButtons
        onPercentageSelect={handlePercentageSelect}
        availableAmount={getCurrentBalance(fromCurrency.symbol)}
        currentAmount={parseFloat(fromAmount) || 0}
      />

      <button 
        className="continue-button"
        onClick={handleContinue}
        disabled={!fromAmount || parseFloat(fromAmount) === 0 || isLoading}
      >
        {isLoading ? 'Processing...' : 'Continue'}
      </button>
    </div>
  );
};

export default InstantSwapWidget;
