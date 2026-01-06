import React, { useState } from 'react';
import { adminService } from '../../../services/adminService';
import { useNotification } from '../../../context/NotificationContext';
import DatePicker from '../../common/DatePicker';
import './DataExport.css';

const DataExport = () => {
  const { showSuccess, showError } = useNotification();
  const [exportType, setExportType] = useState('');
  const [format, setFormat] = useState('excel');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    if (!exportType) {
      showError('Please select an export type');
      return;
    }

    setExporting(true);
    try {
      const response = await adminService.exportData({
        type: exportType,
        format,
        startDate: startDate || undefined,
        endDate: endDate || undefined
      });
      
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${exportType}_export.${format === 'excel' ? 'xlsx' : 'csv'}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      showSuccess('Data exported successfully');
    } catch (error) {
      showError('Failed to export data');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="data-export">
      <h2>Data Export</h2>
      <div className="export-form">
        <div className="form-group">
          <label>Export Type *</label>
          <select
            value={exportType}
            onChange={(e) => setExportType(e.target.value)}
          >
            <option value="">Select Export Type</option>
            <option value="inventory">Inventory</option>
            <option value="employees">Employees</option>
            <option value="customers">Customers</option>
            <option value="clients">Clients</option>
            <option value="transactions">Transactions</option>
            <option value="audit">Audit Trails</option>
          </select>
        </div>

        <div className="form-group">
          <label>Format</label>
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value)}
          >
            <option value="excel">Excel (.xlsx)</option>
            <option value="csv">CSV</option>
          </select>
        </div>

        <div className="form-row">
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

        <div className="form-actions">
          <button 
            type="button" 
            className="btn btn-primary" 
            onClick={handleExport}
            disabled={exporting || !exportType}
          >
            {exporting ? 'Exporting...' : 'Export Data'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataExport;
