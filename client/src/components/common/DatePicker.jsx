import React from 'react';
import './DatePicker.css';

const DatePicker = ({ label, value, onChange, min, max, required = false, error }) => {
  return (
    <div className="date-picker-group">
      {label && (
        <label className="date-picker-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}
      <input
        type="date"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        min={min}
        max={max}
        className={`date-picker-input ${error ? 'error' : ''}`}
        required={required}
      />
      {error && <span className="error-message">{error}</span>}
    </div>
  );
};

export default DatePicker;
