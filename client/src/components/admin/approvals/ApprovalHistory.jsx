import React, { useState, useEffect } from 'react';
import { adminService } from '../../../services/adminService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import DatePicker from '../../common/DatePicker';
import './ApprovalHistory.css';

const ApprovalHistory = () => {
  const { showError } = useNotification();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadHistory();
  }, [pagination.page, startDate, endDate]);

  const loadHistory = async () => {
    try {
      setLoading(true);
      const response = await adminService.getApprovalHistory({
        page: pagination.page,
        limit: pagination.limit,
        startDate: startDate || undefined,
        endDate: endDate || undefined
      });
      
      setHistory(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load approval history');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'requestDate', label: 'Date', render: (row) => new Date(row.requestDate).toLocaleDateString() },
    { key: 'requestType', label: 'Type' },
    { key: 'requestedBy', label: 'Requested By' },
    { key: 'status', label: 'Status' },
    { key: 'approvedBy', label: 'Approved By' },
    { key: 'approvalDate', label: 'Approval Date', render: (row) => row.approvalDate ? new Date(row.approvalDate).toLocaleDateString() : '-' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="approval-history">
      <div className="history-header">
        <h2>Approval History</h2>
        <div className="date-filters">
          <DatePicker
            label="Start Date"
            value={startDate}
            onChange={setStartDate}
          />
          <DatePicker
            label="End Date"
            value={endDate}
            onChange={setEndDate}
            min={startDate}
          />
        </div>
      </div>

      <Table
        data={history}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default ApprovalHistory;
