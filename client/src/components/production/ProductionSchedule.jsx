import React, { useState, useEffect } from 'react';
import { productionService } from '../../services/productionService';
import { useNotification } from '../../context/NotificationContext';
import LoadingSpinner from '../common/LoadingSpinner';
import DatePicker from '../common/DatePicker';
import './ProductionSchedule.css';

const ProductionSchedule = () => {
  const { showError } = useNotification();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);

  useEffect(() => {
    loadSchedule();
  }, [startDate, endDate]);

  const loadSchedule = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API call
      const mockOrders = [
        { id: '1', orderNumber: 'PO-001', productName: 'Product A', plannedStartDate: '2024-01-15', plannedEndDate: '2024-01-20', status: 'in_progress' },
        { id: '2', orderNumber: 'PO-002', productName: 'Product B', plannedStartDate: '2024-01-18', plannedEndDate: '2024-01-25', status: 'planned' }
      ];
      setOrders(mockOrders);
    } catch (error) {
      showError('Failed to load production schedule');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="production-schedule">
      <div className="schedule-header">
        <h2>Production Schedule</h2>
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

      <div className="schedule-timeline">
        {orders.map(order => (
          <div key={order.id} className="schedule-item">
            <div className="schedule-item-header">
              <span className="order-number">{order.orderNumber}</span>
              <span className={`status-badge status-${order.status}`}>
                {order.status.replace('_', ' ')}
              </span>
            </div>
            <div className="schedule-item-body">
              <p className="product-name">{order.productName}</p>
              <div className="schedule-dates">
                <span>Start: {new Date(order.plannedStartDate).toLocaleDateString()}</span>
                <span>End: {new Date(order.plannedEndDate).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductionSchedule;
