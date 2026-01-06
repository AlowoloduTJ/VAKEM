import React from 'react';
import './PrintButton.css';

const PrintButton = ({ onClick, label = 'Print', className = '' }) => {
  const handlePrint = () => {
    if (onClick) {
      onClick();
    } else {
      window.print();
    }
  };

  return (
    <button 
      className={`print-button ${className}`}
      onClick={handlePrint}
      aria-label="Print"
    >
      🖨️ {label}
    </button>
  );
};

export default PrintButton;
