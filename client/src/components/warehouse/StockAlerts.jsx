import React, { useState, useEffect } from 'react';
import { warehouseService } from '../../services/warehouseService';
import { useNotification } from '../../context/NotificationContext';
import LoadingSpinner from '../common/LoadingSpinner';
import Table from '../common/Table';
import './StockAlerts.css';

const StockAlerts = () => {
  const { showError } = useNotification();
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAlerts();
  }, []);

  const loadAlerts = async () => {
    try {
      setLoading(true);
      const response = await warehouseService.getLowStockItems();
      setAlerts(response.data || []);
    } catch (error) {
      showError('Failed to load stock alerts');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'code', label: 'Code' },
    { key: 'name', label: 'Name' },
    { key: 'quantity', label: 'Current Quantity' },
    { key: 'reorderLevel', label: 'Reorder Level' },
    { key: 'status', label: 'Status' },
    { 
      key: 'action', 
      label: 'Action Required',
      render: (row) => {
        const needed = parseFloat(row.reorderLevel) - parseFloat(row.quantity);
        return needed > 0 ? `Order ${needed.toFixed(2)} ${row.unit}` : 'Monitor';
      }
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="stock-alerts">
      <div className="alerts-header">
        <h2>Stock Alerts</h2>
        <span className="alert-count">{alerts.length} items need attention</span>
      </div>

      {alerts.length === 0 ? (
        <div className="no-alerts">
          <p>✓ All inventory items are at healthy levels</p>
        </div>
      ) : (
        <Table data={alerts} columns={columns} />
      )}
    </div>
  );
};

export default StockAlerts;
