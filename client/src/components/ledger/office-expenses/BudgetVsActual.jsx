import React, { useState, useEffect } from 'react';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import DatePicker from '../../common/DatePicker';
import PrintButton from '../../common/PrintButton';
import './BudgetVsActual.css';

const BudgetVsActual = () => {
  const { showError } = useNotification();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [year, setYear] = useState(new Date().getFullYear().toString());

  useEffect(() => {
    loadData();
  }, [year]);

  const loadData = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API call
      const mockData = {
        categories: [
          { name: 'Office Supplies', budget: 50000, actual: 45000, variance: -5000 },
          { name: 'Utilities', budget: 30000, actual: 32000, variance: 2000 },
          { name: 'Travel', budget: 40000, actual: 38000, variance: -2000 },
          { name: 'Marketing', budget: 60000, actual: 55000, variance: -5000 }
        ],
        total: {
          budget: 180000,
          actual: 170000,
          variance: -10000
        }
      };
      setData(mockData);
    } catch (error) {
      showError('Failed to load budget vs actual data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!data) return <div>Data not available</div>;

  return (
    <div className="budget-vs-actual">
      <div className="report-header">
        <h2>Budget vs Actual</h2>
        <div className="header-actions">
          <div className="year-selector">
            <label>Year:</label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              min="2020"
              max="2100"
            />
          </div>
          <PrintButton />
        </div>
      </div>

      <div className="report-content">
        <div className="summary-section">
          <div className="summary-card">
            <h3>Total Budget</h3>
            <p>₦{parseFloat(data.total.budget || 0).toLocaleString()}</p>
          </div>
          <div className="summary-card">
            <h3>Total Actual</h3>
            <p>₦{parseFloat(data.total.actual || 0).toLocaleString()}</p>
          </div>
          <div className={`summary-card ${data.total.variance >= 0 ? 'positive' : 'negative'}`}>
            <h3>Variance</h3>
            <p>₦{Math.abs(parseFloat(data.total.variance || 0)).toLocaleString()}</p>
          </div>
        </div>

        <div className="comparison-table-container">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Budget</th>
                <th>Actual</th>
                <th>Variance</th>
                <th>% Variance</th>
              </tr>
            </thead>
            <tbody>
              {data.categories.map((item, index) => {
                const percentVariance = item.budget > 0 
                  ? ((item.variance / item.budget) * 100).toFixed(1)
                  : 0;
                return (
                  <tr key={index}>
                    <td>{item.name}</td>
                    <td>₦{parseFloat(item.budget).toLocaleString()}</td>
                    <td>₦{parseFloat(item.actual).toLocaleString()}</td>
                    <td className={item.variance >= 0 ? 'positive' : 'negative'}>
                      ₦{Math.abs(parseFloat(item.variance)).toLocaleString()}
                    </td>
                    <td className={item.variance >= 0 ? 'positive' : 'negative'}>
                      {percentVariance}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BudgetVsActual;
