import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import './EmployeeDocuments.css';

const EmployeeDocuments = () => {
  const { id } = useParams();
  const { showError } = useNotification();
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDocuments();
  }, [id]);

  const loadDocuments = async () => {
    try {
      setLoading(true);
      const response = await hrService.getEmployeeDocuments(id);
      setDocuments(response.data || []);
    } catch (error) {
      showError('Failed to load documents');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'documentType', label: 'Document Type' },
    { key: 'fileName', label: 'File Name' },
    { key: 'uploadDate', label: 'Upload Date', render: (row) => new Date(row.uploadDate).toLocaleDateString() },
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <button className="btn-small btn-primary" onClick={() => window.open(row.fileUrl, '_blank')}>
          View
        </button>
      )
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="employee-documents">
      <h2>Employee Documents</h2>
      <Table data={documents} columns={columns} />
    </div>
  );
};

export default EmployeeDocuments;
