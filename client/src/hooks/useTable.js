import { useState, useMemo } from 'react';

export const useTable = (data, columns, options = {}) => {
  const [sortConfig, setSortConfig] = useState(null);
  const [filterConfig, setFilterConfig] = useState({});

  const sortedData = useMemo(() => {
    if (!sortConfig) return data;

    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [data, sortConfig]);

  const filteredData = useMemo(() => {
    return sortedData.filter(row => {
      return Object.entries(filterConfig).every(([key, value]) => {
        if (!value) return true;
        const cellValue = row[key];
        return cellValue?.toString().toLowerCase().includes(value.toLowerCase());
      });
    });
  }, [sortedData, filterConfig]);

  const handleSort = (key) => {
    setSortConfig(prev => {
      if (prev?.key === key) {
        if (prev.direction === 'asc') {
          return { key, direction: 'desc' };
        }
        return null;
      }
      return { key, direction: 'asc' };
    });
  };

  const handleFilter = (key, value) => {
    setFilterConfig(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const resetFilters = () => {
    setFilterConfig({});
    setSortConfig(null);
  };

  return {
    data: filteredData,
    sortConfig,
    filterConfig,
    handleSort,
    handleFilter,
    resetFilters
  };
};
