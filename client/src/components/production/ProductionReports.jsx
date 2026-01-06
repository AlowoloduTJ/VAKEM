import React, { useState } from 'react';
import DatePicker from '../common/DatePicker';
import PrintButton from '../common/PrintButton';
import './ProductionReports.css';

const ProductionReports = () => {
  const [reportType, setReportType] = useState('orders');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleGenerate = () => {
    // Report generation logic would go here
    console.log('Generating report:', { reportType, startDate, endDate });
  };

  return (
    <div className="production-reports">
      <h2>Production Reports</h2>
      
      <div className="report-filters">
        <div className="form-group">
          <label>Report Type</label>
          <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
            <option value="orders">Production Orders</option>
            <option value="efficiency">Production Efficiency</option>
            <option value="wastage">Wastage Report</option>
            <option value="quality">Quality Control</option>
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

export default ProductionReports;
