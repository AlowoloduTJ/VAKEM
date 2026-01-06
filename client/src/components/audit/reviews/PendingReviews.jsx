import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auditService } from '../../../services/auditService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import './PendingReviews.css';

const PendingReviews = () => {
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPendingReviews();
  }, []);

  const loadPendingReviews = async () => {
    try {
      setLoading(true);
      const response = await auditService.getPendingReviews();
      setReviews(response.data || []);
    } catch (error) {
      showError('Failed to load pending reviews');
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
    { key: 'priority', label: 'Priority', render: (row) => (
      <span className={`priority-badge priority-${row.priority}`}>{row.priority}</span>
    )},
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <button className="btn-small btn-primary" onClick={() => navigate(`/audit/reviews/${row.id}`)}>
          Review
        </button>
      )
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="pending-reviews">
      <h2>Pending Reviews</h2>
      <Table data={reviews} columns={columns} />
    </div>
  );
};

export default PendingReviews;
