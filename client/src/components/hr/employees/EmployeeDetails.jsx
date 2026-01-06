import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './EmployeeDetails.css';

const EmployeeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEmployee();
  }, [id]);

  const loadEmployee = async () => {
    try {
      setLoading(true);
      const response = await hrService.getEmployeeById(id);
      setEmployee(response.data);
    } catch (error) {
      showError('Failed to load employee details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!employee) return <div>Employee not found</div>;

  return (
    <div className="employee-details">
      <div className="details-header">
        <button className="btn btn-secondary" onClick={() => navigate('/hr/employees')}>
          ← Back
        </button>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={() => navigate(`/hr/employees/${id}/edit`)}>
            Edit
          </button>
        </div>
      </div>

      <div className="details-content">
        <div className="details-section">
          <h2>{employee.firstName} {employee.lastName}</h2>
          <div className="details-grid">
            <div className="detail-item">
              <label>Employee ID</label>
              <span>{employee.employeeId || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <label>Email</label>
              <span>{employee.email || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <label>Phone</label>
              <span>{employee.phone || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <label>Department</label>
              <span>{employee.department || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <label>Position</label>
              <span>{employee.position || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <label>Hire Date</label>
              <span>{employee.hireDate ? new Date(employee.hireDate).toLocaleDateString() : 'N/A'}</span>
            </div>
            <div className="detail-item">
              <label>Status</label>
              <span className={`status-badge status-${employee.status}`}>
                {employee.status}
              </span>
            </div>
          </div>
        </div>

        <div className="details-tabs">
          <button className="tab-btn active" onClick={() => navigate(`/hr/employees/${id}/documents`)}>
            Documents
          </button>
          <button className="tab-btn" onClick={() => navigate(`/hr/employees/${id}/history`)}>
            History
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetails;
