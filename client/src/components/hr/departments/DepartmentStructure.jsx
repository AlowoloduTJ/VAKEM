import React, { useState, useEffect } from 'react';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './DepartmentStructure.css';

const DepartmentStructure = () => {
  const { showError } = useNotification();
  const [structure, setStructure] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStructure();
  }, []);

  const loadStructure = async () => {
    try {
      setLoading(true);
      const response = await hrService.getDepartmentStructure();
      setStructure(response.data);
    } catch (error) {
      showError('Failed to load department structure');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!structure) return <div>Department structure not available</div>;

  return (
    <div className="department-structure">
      <h2>Department Structure</h2>
      <div className="structure-content">
        {structure.departments?.map((dept, index) => (
          <div key={index} className="department-card">
            <h3>{dept.name}</h3>
            <p>Manager: {dept.manager || 'N/A'}</p>
            <p>Employees: {dept.employeeCount || 0}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DepartmentStructure;
