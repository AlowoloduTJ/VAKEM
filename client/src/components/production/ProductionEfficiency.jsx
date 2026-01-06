import React, { useState, useEffect } from 'react';
import { productionService } from '../../services/productionService';
import { useNotification } from '../../context/NotificationContext';
import LoadingSpinner from '../common/LoadingSpinner';
import DatePicker from '../common/DatePicker';
import './ProductionEfficiency.css';

const ProductionEfficiency = () => {
  const { showError } = useNotification();
  const [efficiency, setEfficiency] = useState(null);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadEfficiency();
  }, [startDate, endDate]);

  const loadEfficiency = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API call
      const mockEfficiency = {
        totalOrders: 50,
        completedOrders: 45,
        onTimeOrders: 40,
        averageCompletionTime: 5.2,
        efficiencyRate: 88.5
      };
      setEfficiency(mockEfficiency);
    } catch (error) {
      showError('Failed to load production efficiency');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="production-efficiency">
      <div className="efficiency-header">
        <h2>Production Efficiency</h2>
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
            min={startDate}
          />
        </div>
      </div>

      {efficiency && (
        <div className="efficiency-metrics">
          <div className="metric-card">
            <h3>Total Orders</h3>
            <p className="metric-value">{efficiency.totalOrders}</p>
          </div>
          <div className="metric-card">
            <h3>Completed Orders</h3>
            <p className="metric-value">{efficiency.completedOrders}</p>
          </div>
          <div className="metric-card">
            <h3>On-Time Completion</h3>
            <p className="metric-value">{efficiency.onTimeOrders}</p>
          </div>
          <div className="metric-card">
            <h3>Average Completion Time</h3>
            <p className="metric-value">{efficiency.averageCompletionTime} days</p>
          </div>
          <div className="metric-card highlight">
            <h3>Efficiency Rate</h3>
            <p className="metric-value-large">{efficiency.efficiencyRate}%</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductionEfficiency;
