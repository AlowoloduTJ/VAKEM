import React, { useState } from 'react';
import { adminService } from '../../../services/adminService';
import { useNotification } from '../../../context/NotificationContext';
import './DataImport.css';

const DataImport = () => {
  const { showSuccess, showError } = useNotification();
  const [file, setFile] = useState(null);
  const [importType, setImportType] = useState('');
  const [importing, setImporting] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !importType) {
      showError('Please select a file and import type');
      return;
    }

    setImporting(true);
    try {
      await adminService.importData(file, importType);
      showSuccess('Data imported successfully');
      setFile(null);
      setImportType('');
      e.target.reset();
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to import data');
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="data-import">
      <h2>Data Import</h2>
      <form onSubmit={handleSubmit} className="import-form">
        <div className="form-group">
          <label>Import Type *</label>
          <select
            value={importType}
            onChange={(e) => setImportType(e.target.value)}
            required
          >
            <option value="">Select Import Type</option>
            <option value="inventory">Inventory</option>
            <option value="employees">Employees</option>
            <option value="customers">Customers</option>
            <option value="clients">Clients</option>
            <option value="suppliers">Suppliers</option>
          </select>
        </div>

        <div className="form-group">
          <label>File * (.xlsx, .xls, .docx)</label>
          <input
            type="file"
            accept=".xlsx,.xls,.docx"
            onChange={handleFileChange}
            required
          />
        </div>

        <div className="form-info">
          <p>Supported formats: Excel (.xlsx, .xls) and Word (.docx)</p>
          <p>Please ensure your file matches the required format for the selected import type.</p>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={importing || !file || !importType}>
            {importing ? 'Importing...' : 'Import Data'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default DataImport;
