import React from 'react';
import './RequoteButton.css';

const RequoteButton = ({ onClick, isLoading = false, disabled = false, children = 'Requote' }) => {
  return (
    <button 
      className={`requote-button ${isLoading ? 'loading' : ''}`}
      onClick={onClick}
      disabled={disabled || isLoading}
      aria-label="Get new quote"
    >
      {isLoading ? (
        <div className="button-loading">
          <div className="spinner"></div>
          <span>Getting Quote...</span>
        </div>
      ) : (
        children
      )}
    </button>
  );
};

export default RequoteButton;

