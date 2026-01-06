import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ size = 'medium', fullScreen = false }) => {
  const spinnerClass = `spinner spinner-${size} ${fullScreen ? 'spinner-fullscreen' : ''}`;

  return (
    <div className={spinnerClass}>
      <div className="spinner-border" role="status">
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
};

export default LoadingSpinner;
