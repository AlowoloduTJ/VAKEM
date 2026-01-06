import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { auditService } from '../../../services/auditService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import ReviewComments from './ReviewComments';
import './ReviewDetails.css';

const ReviewDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReview();
  }, [id]);

  const loadReview = async () => {
    try {
      setLoading(true);
      const response = await auditService.getReviewById(id);
      setReview(response.data);
    } catch (error) {
      showError('Failed to load review details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!review) return <div>Review not found</div>;

  return (
    <div className="review-details">
      <div className="details-header">
        <button className="btn btn-secondary" onClick={() => navigate('/audit/reviews')}>
          ← Back
        </button>
      </div>

      <div className="details-content">
        <div className="details-section">
          <h2>Review Details</h2>
          <div className="details-grid">
            <div className="detail-item">
              <label>Review Date</label>
              <span>{new Date(review.reviewDate).toLocaleDateString()}</span>
            </div>
            <div className="detail-item">
              <label>Review Type</label>
              <span>{review.reviewType}</span>
            </div>
            <div className="detail-item">
              <label>Entity</label>
              <span>{review.entity}</span>
            </div>
            <div className="detail-item">
              <label>Entity ID</label>
              <span>{review.entityId}</span>
            </div>
            <div className="detail-item">
              <label>Reviewer</label>
              <span>{review.reviewer}</span>
            </div>
            <div className="detail-item">
              <label>Status</label>
              <span className={`status-badge status-${review.status}`}>{review.status}</span>
            </div>
            {review.description && (
              <div className="detail-item full-width">
                <label>Description</label>
                <p>{review.description}</p>
              </div>
            )}
          </div>
        </div>

        <ReviewComments reviewId={id} />
      </div>
    </div>
  );
};

export default ReviewDetails;
