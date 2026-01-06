import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import SearchBar from '../../common/SearchBar';
import './DepartmentList.css';

const DepartmentList = () => {
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadDepartments();
  }, [pagination.page, search]);

  const loadDepartments = async () => {
    try {
      setLoading(true);
      const response = await hrService.getDepartments({
        page: pagination.page,
        limit: pagination.limit,
        search
      });
      
      setDepartments(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load departments');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'name', label: 'Department Name' },
    { key: 'code', label: 'Code' },
    { key: 'manager', label: 'Manager' },
    { key: 'employeeCount', label: 'Employees' },
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <div className="action-buttons">
          <button className="btn-small btn-primary" onClick={() => navigate(`/hr/departments/${row.id}`)}>
            View
          </button>
        </div>
      )
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="department-list">
      <div className="list-header">
        <h2>Departments</h2>
        <button className="btn btn-primary" onClick={() => navigate('/hr/departments/add')}>
          + Add Department
        </button>
      </div>

      <div className="list-filters">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search departments..."
        />
      </div>

      <Table
        data={departments}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default DepartmentList;
