import React, { useState } from 'react';
import './AuditTrailFilter.css';

const AuditTrailFilter = ({ onFilterChange, filters }) => {
  const [localFilters, setLocalFilters] = useState(filters || {
    action: '',
    userId: '',
    entity: '',
    startDate: '',
    endDate: ''
  });

  const handleChange = (field, value) => {
    const newFilters = { ...localFilters, [field]: value };
    setLocalFilters(newFilters);
    if (onFilterChange) {
      onFilterChange(newFilters);
    }
  };

  const handleReset = () => {
    const resetFilters = {
      action: '',
      userId: '',
      entity: '',
      startDate: '',
      endDate: ''
    };
    setLocalFilters(resetFilters);
    if (onFilterChange) {
      onFilterChange(resetFilters);
    }
  };

  return (
    <div className="audit-trail-filter">
      <div className="filter-header">
        <h3>Filters</h3>
        <button className="btn-small btn-secondary" onClick={handleReset}>
          Reset
        </button>
      </div>

      <div className="filter-fields">
        <div className="filter-field">
          <label>Action</label>
          <select
            value={localFilters.action}
            onChange={(e) => handleChange('action', e.target.value)}
          >
            <option value="">All Actions</option>
            <option value="create">Create</option>
            <option value="update">Update</option>
            <option value="delete">Delete</option>
            <option value="view">View</option>
            <option value="login">Login</option>
            <option value="logout">Logout</option>
          </select>
        </div>

        <div className="filter-field">
          <label>User ID</label>
          <input
            type="text"
            value={localFilters.userId}
            onChange={(e) => handleChange('userId', e.target.value)}
            placeholder="Enter user ID"
          />
        </div>

        <div className="filter-field">
          <label>Entity</label>
          <input
            type="text"
            value={localFilters.entity}
            onChange={(e) => handleChange('entity', e.target.value)}
            placeholder="Enter entity name"
          />
        </div>

        <div className="filter-field">
          <label>Start Date</label>
          <input
            type="date"
            value={localFilters.startDate}
            onChange={(e) => handleChange('startDate', e.target.value)}
          />
        </div>

        <div className="filter-field">
          <label>End Date</label>
          <input
            type="date"
            value={localFilters.endDate}
            onChange={(e) => handleChange('endDate', e.target.value)}
            min={localFilters.startDate}
          />
        </div>
      </div>
    </div>
  );
};

export default AuditTrailFilter;
