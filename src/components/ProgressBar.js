import React from 'react';
import './ProgressBar.css';

const ProgressBar = ({ progress }) => {
  return (
    <div className="progress-bar-container">
      <div 
        className="progress-bar-fill" 
        style={{ width: `${progress}%` }}
      >
        <div className="progress-bar-text">{progress}%</div>
      </div>
    </div>
  );
};

export default ProgressBar;