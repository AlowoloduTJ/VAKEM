import React, { useState, useEffect } from 'react';
import { auditService } from '../../../services/auditService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './ComplianceChecklist.css';

const ComplianceChecklist = () => {
  const { showSuccess, showError } = useNotification();
  const [checklist, setChecklist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadChecklist();
  }, []);

  const loadChecklist = async () => {
    try {
      setLoading(true);
      const response = await auditService.getComplianceChecklist();
      setChecklist(response.data || []);
    } catch (error) {
      showError('Failed to load compliance checklist');
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (id, currentStatus) => {
    try {
      await auditService.updateComplianceItem(id, { 
        compliant: !currentStatus 
      });
      showSuccess('Compliance status updated');
      loadChecklist();
    } catch (error) {
      showError('Failed to update compliance status');
    }
  };

  if (loading) return <LoadingSpinner />;

  const categories = checklist.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="compliance-checklist">
      <h2>Compliance Checklist</h2>
      
      {Object.entries(categories).map(([category, items]) => (
        <div key={category} className="checklist-category">
          <h3>{category}</h3>
          <div className="checklist-items">
            {items.map((item) => (
              <div key={item.id} className="checklist-item">
                <div className="item-content">
                  <input
                    type="checkbox"
                    checked={item.compliant}
                    onChange={() => handleToggle(item.id, item.compliant)}
                    className="compliance-checkbox"
                  />
                  <label>{item.description}</label>
                </div>
                <span className={`status-badge ${item.compliant ? 'compliant' : 'non-compliant'}`}>
                  {item.compliant ? 'Compliant' : 'Non-Compliant'}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ComplianceChecklist;
