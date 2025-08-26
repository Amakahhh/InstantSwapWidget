import React from 'react';
import './InfoBox.css';

const InfoBox = ({ message = "Swapping may be subject to changing rates. Values displayed are only estimates of current market price." }) => {
  return (
    <div className="info-box">
      <div className="info-icon">
        <span style={{ color: 'white', fontSize: '12px', fontWeight: 'bold' }}>i</span>
      </div>
      <span className="info-message">{message}</span>
    </div>
  );
};

export default InfoBox;
