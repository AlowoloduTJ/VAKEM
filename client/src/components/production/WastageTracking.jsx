import React, { useState, useEffect } from 'react';
import { productionService } from '../../services/productionService';
import { useNotification } from '../../context/NotificationContext';
import LoadingSpinner from '../common/LoadingSpinner';
import Table from '../common/Table';
import DatePicker from '../common/DatePicker';
import './WastageTracking.css';

const WastageTracking = () => {
  const { showError } = useNotification();
  const [wastage, setWastage] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    loadWastage();
  }, [startDate, endDate]);

  const loadWastage = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API call
      const mockWastage = [
        { id: '1', productionOrder: 'PO-001', material: 'Material A', quantity: 10, reason: 'Production error', date: '2024-01-15' },
        { id: '2', productionOrder: 'PO-002', material: 'Material B', quantity: 5, reason: 'Quality issue', date: '2024-01-14' }
      ];
      setWastage(mockWastage);
    } catch (error) {
      showError('Failed to load wastage records');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'productionOrder', label: 'Production Order' },
    { key: 'material', label: 'Material' },
    { key: 'quantity', label: 'Wastage Quantity' },
    { key: 'reason', label: 'Reason' },
    { key: 'date', label: 'Date', render: (row) => new Date(row.date).toLocaleDateString() }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="wastage-tracking">
      <div className="tracking-header">
        <h2>Wastage Tracking</h2>
        <div className="date-filters">
          <DatePicker
            label="Start Date"
            value={startDate}
            onChange={setStartDate}
          />
          <DatePicker
            label="End Date"
            value={endDate}
            onChange={setEndDate}
          />
        </div>
      </div>

      <Table data={wastage} columns={columns} />
    </div>
  );
};

export default WastageTracking;
