import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { auditService } from '../../../services/auditService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import PrintButton from '../../common/PrintButton';
import './AuditTrailDetails.css';

const AuditTrailDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [trail, setTrail] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTrail();
  }, [id]);

  const loadTrail = async () => {
    try {
      setLoading(true);
      const response = await auditService.getAuditTrailById(id);
      setTrail(response.data);
    } catch (error) {
      showError('Failed to load audit trail details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!trail) return <div>Audit trail not found</div>;

  return (
    <div className="audit-trail-details">
      <div className="details-header">
        <button className="btn btn-secondary" onClick={() => navigate('/audit/trails')}>
          ← Back
        </button>
        <PrintButton />
      </div>

      <div className="details-content">
        <div className="details-section">
          <h2>Audit Trail Details</h2>
          <div className="details-grid">
            <div className="detail-item">
              <label>Timestamp</label>
              <span>{new Date(trail.timestamp).toLocaleString()}</span>
            </div>
            <div className="detail-item">
              <label>User</label>
              <span>{trail.userName || trail.userId}</span>
            </div>
            <div className="detail-item">
              <label>Action</label>
              <span className={`action-badge action-${trail.action}`}>{trail.action}</span>
            </div>
            <div className="detail-item">
              <label>Entity</label>
              <span>{trail.entity}</span>
            </div>
            <div className="detail-item">
              <label>Entity ID</label>
              <span>{trail.entityId}</span>
            </div>
            <div className="detail-item">
              <label>IP Address</label>
              <span>{trail.ipAddress || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <label>User Agent</label>
              <span>{trail.userAgent || 'N/A'}</span>
            </div>
            {trail.description && (
              <div className="detail-item full-width">
                <label>Description</label>
                <p>{trail.description}</p>
              </div>
            )}
            {trail.changes && (
              <div className="detail-item full-width">
                <label>Changes</label>
                <pre className="changes-json">{JSON.stringify(trail.changes, null, 2)}</pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditTrailDetails;
