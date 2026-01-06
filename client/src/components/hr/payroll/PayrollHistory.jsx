import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import './PayrollHistory.css';

const PayrollHistory = () => {
  const { employeeId } = useParams();
  const { showError } = useNotification();
  const [payrolls, setPayrolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadPayrollHistory();
  }, [employeeId, pagination.page]);

  const loadPayrollHistory = async () => {
    try {
      setLoading(true);
      const response = await hrService.getEmployeePayrolls(employeeId, {
        page: pagination.page,
        limit: pagination.limit
      });
      
      setPayrolls(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load payroll history');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'payPeriod', label: 'Pay Period', render: (row) => new Date(row.payPeriod).toLocaleDateString() },
    { 
      key: 'basicSalary', 
      label: 'Basic Salary',
      render: (row) => `₦${parseFloat(row.basicSalary || 0).toLocaleString()}`
    },
    { 
      key: 'allowances', 
      label: 'Allowances',
      render: (row) => `₦${parseFloat(row.allowances || 0).toLocaleString()}`
    },
    { 
      key: 'deductions', 
      label: 'Deductions',
      render: (row) => `₦${parseFloat(row.deductions || 0).toLocaleString()}`
    },
    { 
      key: 'netPay', 
      label: 'Net Pay',
      render: (row) => `₦${parseFloat(row.netPay || 0).toLocaleString()}`
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="payroll-history">
      <h2>Payroll History</h2>
      <Table
        data={payrolls}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default PayrollHistory;
