import React, { useState } from 'react';
import DatePicker from '../common/DatePicker';
import PrintButton from '../common/PrintButton';
import './WarehouseReports.css';

const WarehouseReports = () => {
  const [reportType, setReportType] = useState('inventory');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleGenerate = () => {
    // Report generation logic would go here
    console.log('Generating report:', { reportType, startDate, endDate });
  };

  return (
    <div className="warehouse-reports">
      <h2>Warehouse Reports</h2>
      
      <div className="report-filters">
        <div className="form-group">
          <label>Report Type</label>
          <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
            <option value="inventory">Inventory Report</option>
            <option value="movements">Stock Movements</option>
            <option value="purchases">Purchase History</option>
            <option value="transfers">Transfer History</option>
            <option value="valuation">Inventory Valuation</option>
          </select>
        </div>

        <DatePicker
          label="Start Date"
          value={startDate}
          onChange={setStartDate}
        />

        <DatePicker
          label="End Date"
          value={endDate}
          onChange={setEndDate}
        />

        <div className="form-actions">
          <button className="btn btn-primary" onClick={handleGenerate}>
            Generate Report
          </button>
          <PrintButton />
        </div>
      </div>

      <div className="report-preview">
        <p>Report preview will appear here</p>
      </div>
    </div>
  );
};

export default WarehouseReports;
