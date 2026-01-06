import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auditService } from '../../../services/auditService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import DatePicker from '../../common/DatePicker';
import './ReviewHistory.css';

const ReviewHistory = () => {
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadReviewHistory();
  }, [pagination.page, startDate, endDate]);

  const loadReviewHistory = async () => {
    try {
      setLoading(true);
      const response = await auditService.getReviewHistory({
        page: pagination.page,
        limit: pagination.limit,
        startDate: startDate || undefined,
        endDate: endDate || undefined
      });
      
      setReviews(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load review history');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'reviewDate', label: 'Review Date', render: (row) => new Date(row.reviewDate).toLocaleDateString() },
    { key: 'reviewType', label: 'Type' },
    { key: 'entity', label: 'Entity' },
    { key: 'entityId', label: 'Entity ID' },
    { key: 'reviewer', label: 'Reviewer' },
    { key: 'status', label: 'Status' },
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <button className="btn-small btn-primary" onClick={() => navigate(`/audit/reviews/${row.id}`)}>
          View
        </button>
      )
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="review-history">
      <div className="history-header">
        <h2>Review History</h2>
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

      <Table
        data={reviews}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default ReviewHistory;
