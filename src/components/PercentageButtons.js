import React from 'react';
import './PercentageButtons.css';

const PercentageButtons = ({ onPercentageSelect, availableAmount, currentAmount }) => {
  const percentages = [10, 25, 50, 75, 'Max'];

  const handlePercentageClick = (percentage) => {
    if (percentage === 'Max') {
      onPercentageSelect(100);
    } else {
      onPercentageSelect(percentage);
    }
  };

  return (
    <div className="percentage-buttons">
      {percentages.map((percentage) => (
        <button
          key={percentage}
          className="percentage-button"
          onClick={() => handlePercentageClick(percentage)}
          title={`${percentage === 'Max' ? '100' : percentage}% of available balance`}
        >
          {percentage === 'Max' ? 'Max' : `${percentage}%`}
        </button>
      ))}
    </div>
  );
};

export default PercentageButtons;
