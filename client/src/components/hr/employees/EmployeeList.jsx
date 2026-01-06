import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import SearchBar from '../../common/SearchBar';
import FilterDropdown from '../../common/FilterDropdown';
import './EmployeeList.css';

const EmployeeList = () => {
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadEmployees();
  }, [pagination.page, search, departmentFilter]);

  const loadEmployees = async () => {
    try {
      setLoading(true);
      const response = await hrService.getEmployees({
        page: pagination.page,
        limit: pagination.limit,
        search,
        department: departmentFilter || undefined
      });
      
      setEmployees(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load employees');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'employeeId', label: 'Employee ID' },
    { key: 'firstName', label: 'Name', render: (row) => `${row.firstName} ${row.lastName}` },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'department', label: 'Department' },
    { key: 'position', label: 'Position' },
    { key: 'status', label: 'Status' },
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <div className="action-buttons">
          <button className="btn-small btn-primary" onClick={() => navigate(`/hr/employees/${row.id}`)}>
            View
          </button>
          <button className="btn-small btn-secondary" onClick={() => navigate(`/hr/employees/${row.id}/edit`)}>
            Edit
          </button>
        </div>
      )
    }
  ];

  const departmentOptions = [
    { value: '', label: 'All Departments' },
    { value: 'IT', label: 'IT' },
    { value: 'HR', label: 'HR' },
    { value: 'Finance', label: 'Finance' },
    { value: 'Operations', label: 'Operations' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="employee-list">
      <div className="list-header">
        <h2>Employees</h2>
        <button className="btn btn-primary" onClick={() => navigate('/hr/employees/add')}>
          + Add Employee
        </button>
      </div>

      <div className="list-filters">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search employees..."
        />
        <FilterDropdown
          value={departmentFilter}
          onChange={setDepartmentFilter}
          options={departmentOptions}
          label="Department"
        />
      </div>

      <Table
        data={employees}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default EmployeeList;
