import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './SalaryStructure.css';

const SalaryStructure = () => {
  const { employeeId } = useParams();
  const { showError } = useNotification();
  const [structure, setStructure] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSalaryStructure();
  }, [employeeId]);

  const loadSalaryStructure = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API call
      const mockStructure = {
        basicSalary: 200000,
        allowances: 50000,
        deductions: 25000,
        netSalary: 225000
      };
      setStructure(mockStructure);
    } catch (error) {
      showError('Failed to load salary structure');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!structure) return <div>Salary structure not available</div>;

  return (
    <div className="salary-structure">
      <h2>Salary Structure</h2>
      <div className="structure-content">
        <div className="structure-item">
          <label>Basic Salary</label>
          <span>₦{parseFloat(structure.basicSalary || 0).toLocaleString()}</span>
        </div>
        <div className="structure-item">
          <label>Allowances</label>
          <span>₦{parseFloat(structure.allowances || 0).toLocaleString()}</span>
        </div>
        <div className="structure-item">
          <label>Deductions</label>
          <span>₦{parseFloat(structure.deductions || 0).toLocaleString()}</span>
        </div>
        <div className="structure-item highlight">
          <label>Net Salary</label>
          <span>₦{parseFloat(structure.netSalary || 0).toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export default SalaryStructure;
