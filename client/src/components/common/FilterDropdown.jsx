import React from 'react';
import './FilterDropdown.css';

const FilterDropdown = ({ value, onChange, options, label }) => {
  return (
    <div className="filter-dropdown">
      {label && <label className="filter-label">{label}</label>}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="filter-select"
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterDropdown;
