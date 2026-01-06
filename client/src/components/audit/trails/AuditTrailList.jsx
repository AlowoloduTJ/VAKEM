import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auditService } from '../../../services/auditService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import SearchBar from '../../common/SearchBar';
import FilterDropdown from '../../common/FilterDropdown';
import DatePicker from '../../common/DatePicker';
import './AuditTrailList.css';

const AuditTrailList = () => {
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [trails, setTrails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [actionFilter, setActionFilter] = useState('');
  const [userFilter, setUserFilter] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadTrails();
  }, [pagination.page, search, actionFilter, userFilter, startDate, endDate]);

  const loadTrails = async () => {
    try {
      setLoading(true);
      const response = await auditService.getAuditTrails({
        page: pagination.page,
        limit: pagination.limit,
        search,
        action: actionFilter || undefined,
        userId: userFilter || undefined,
        startDate: startDate || undefined,
        endDate: endDate || undefined
      });
      
      setTrails(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load audit trails');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'timestamp', label: 'Date/Time', render: (row) => new Date(row.timestamp).toLocaleString() },
    { key: 'user', label: 'User', render: (row) => row.userName || row.userId },
    { key: 'action', label: 'Action' },
    { key: 'entity', label: 'Entity' },
    { key: 'entityId', label: 'Entity ID' },
    { key: 'ipAddress', label: 'IP Address' },
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <button className="btn-small btn-primary" onClick={() => navigate(`/audit/trails/${row.id}`)}>
          View
        </button>
      )
    }
  ];

  const actionOptions = [
    { value: '', label: 'All Actions' },
    { value: 'create', label: 'Create' },
    { value: 'update', label: 'Update' },
    { value: 'delete', label: 'Delete' },
    { value: 'view', label: 'View' },
    { value: 'login', label: 'Login' },
    { value: 'logout', label: 'Logout' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="audit-trail-list">
      <div className="list-header">
        <h2>Audit Trails</h2>
      </div>

      <div className="list-filters">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search audit trails..."
        />
        <FilterDropdown
          value={actionFilter}
          onChange={setActionFilter}
          options={actionOptions}
          label="Action"
        />
        <input
          type="text"
          placeholder="User ID"
          value={userFilter}
          onChange={(e) => setUserFilter(e.target.value)}
          className="filter-input"
        />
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

      <Table
        data={trails}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default AuditTrailList;
