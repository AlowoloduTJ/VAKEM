import React from 'react';
import Pagination from './Pagination';
import './Table.css';

const Table = ({ data, columns, pagination, onPageChange, onRowClick }) => {
  const formatCellValue = (value, key) => {
    if (value === null || value === undefined) return '-';
    
    if (key === 'status') {
      const statusMap = {
        'in_stock': { label: 'In Stock', class: 'status-in-stock' },
        'low_stock': { label: 'Low Stock', class: 'status-low-stock' },
        'out_of_stock': { label: 'Out of Stock', class: 'status-out-stock' },
        'reserved': { label: 'Reserved', class: 'status-reserved' }
      };
      const status = statusMap[value] || { label: value, class: '' };
      return <span className={`status-badge ${status.class}`}>{status.label}</span>;
    }

    if (typeof value === 'number' && key.includes('Price')) {
      return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN'
      }).format(value);
    }

    return value;
  };

  return (
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map(column => (
              <th key={column.key}>{column.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="empty-state">
                No data available
              </td>
            </tr>
          ) : (
            data.map((row, index) => (
              <tr 
                key={row.id || index}
                onClick={() => onRowClick && onRowClick(row)}
                className={onRowClick ? 'clickable-row' : ''}
              >
                {columns.map(column => (
                  <td key={column.key}>
                    {column.render ? column.render(row) : formatCellValue(row[column.key], column.key)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
      
      {pagination && pagination.total > 0 && (
        <Pagination
          currentPage={pagination.page}
          totalPages={pagination.pages || Math.ceil(pagination.total / pagination.limit)}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
};

export default Table;
