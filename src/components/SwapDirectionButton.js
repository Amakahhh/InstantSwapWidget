import React from 'react';
import './SwapDirectionButton.css';

const SwapDirectionButton = ({ onClick, disabled = false }) => {
  return (
    <button 
      className="swap-direction-button"
      onClick={onClick}
      disabled={disabled}
      aria-label="Swap direction"
    >
      <svg 
        width="20" 
        height="20" 
        viewBox="0 0 20 20" 
        fill="none"
        className="swap-arrows"
      >
        <path 
          d="M10 4L10 8M10 8L7 5M10 8L13 5" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
        <path 
          d="M10 12L10 16M10 12L7 15M10 12L13 15" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
};

export default SwapDirectionButton;

