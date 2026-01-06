import React, { useState, useEffect } from 'react';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import DatePicker from '../../common/DatePicker';
import ConfirmDialog from '../../common/ConfirmDialog';
import './PayrollProcessing.css';

const PayrollProcessing = () => {
  const { showSuccess, showError } = useNotification();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [processId, setProcessId] = useState(null);
  const [payPeriod, setPayPeriod] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadEmployees();
  }, [payPeriod]);

  const loadEmployees = async () => {
    try {
      setLoading(true);
      const response = await hrService.getEmployees();
      setEmployees(response.data.items || []);
    } catch (error) {
      showError('Failed to load employees');
    } finally {
      setLoading(false);
    }
  };

  const handleProcess = async () => {
    try {
      setProcessing(true);
      await hrService.processPayroll({ payPeriod, employeeIds: employees.map(e => e.id) });
      showSuccess('Payroll processed successfully');
      setProcessId(null);
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to process payroll');
    } finally {
      setProcessing(false);
    }
  };

  const columns = [
    { key: 'employeeId', label: 'Employee ID' },
    { key: 'name', label: 'Name', render: (row) => `${row.firstName} ${row.lastName}` },
    { key: 'department', label: 'Department' },
    { key: 'position', label: 'Position' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="payroll-processing">
      <div className="processing-header">
        <h2>Payroll Processing</h2>
        <div className="header-actions">
          <DatePicker
            label="Pay Period"
            value={payPeriod}
            onChange={setPayPeriod}
          />
          <button className="btn btn-primary" onClick={() => setProcessId('process')}>
            Process Payroll
          </button>
        </div>
      </div>

      <Table data={employees} columns={columns} />

      <ConfirmDialog
        isOpen={!!processId}
        onClose={() => setProcessId(null)}
        onConfirm={handleProcess}
        title="Process Payroll"
        message={`Are you sure you want to process payroll for ${employees.length} employees?`}
        confirmText="Process"
        cancelText="Cancel"
        type="warning"
      />
    </div>
  );
};

export default PayrollProcessing;
