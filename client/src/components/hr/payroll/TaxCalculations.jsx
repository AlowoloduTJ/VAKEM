import React, { useState, useEffect } from 'react';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import './TaxCalculations.css';

const TaxCalculations = () => {
  const { showError } = useNotification();
  const [taxes, setTaxes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTaxCalculations();
  }, []);

  const loadTaxCalculations = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API call
      const mockTaxes = [
        { id: 1, employeeName: 'John Doe', grossSalary: 250000, taxAmount: 25000, netSalary: 225000 }
      ];
      setTaxes(mockTaxes);
    } catch (error) {
      showError('Failed to load tax calculations');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'employeeName', label: 'Employee' },
    { 
      key: 'grossSalary', 
      label: 'Gross Salary',
      render: (row) => `₦${parseFloat(row.grossSalary || 0).toLocaleString()}`
    },
    { 
      key: 'taxAmount', 
      label: 'Tax Amount',
      render: (row) => `₦${parseFloat(row.taxAmount || 0).toLocaleString()}`
    },
    { 
      key: 'netSalary', 
      label: 'Net Salary',
      render: (row) => `₦${parseFloat(row.netSalary || 0).toLocaleString()}`
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="tax-calculations">
      <h2>Tax Calculations</h2>
      <Table data={taxes} columns={columns} />
    </div>
  );
};

export default TaxCalculations;
