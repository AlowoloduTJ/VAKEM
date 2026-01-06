import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import DatePicker from '../../common/DatePicker';
import './DivisionBudget.css';

const DivisionBudget = () => {
  const { id } = useParams();
  const { showError } = useNotification();
  const [budget, setBudget] = useState(null);
  const [loading, setLoading] = useState(true);
  const [year, setYear] = useState(new Date().getFullYear().toString());

  useEffect(() => {
    loadBudget();
  }, [id, year]);

  const loadBudget = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getDivisionBudget(id, { year });
      setBudget(response.data);
    } catch (error) {
      showError('Failed to load budget');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!budget) return <div>Budget not available</div>;

  return (
    <div className="division-budget">
      <div className="budget-header">
        <h2>Division Budget</h2>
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
      </div>

      <div className="budget-content">
        <div className="budget-summary">
          <div className="summary-item">
            <label>Total Budget</label>
            <span>₦{parseFloat(budget.totalBudget || 0).toLocaleString()}</span>
          </div>
          <div className="summary-item">
            <label>Allocated</label>
            <span>₦{parseFloat(budget.allocated || 0).toLocaleString()}</span>
          </div>
          <div className="summary-item">
            <label>Spent</label>
            <span>₦{parseFloat(budget.spent || 0).toLocaleString()}</span>
          </div>
          <div className="summary-item highlight">
            <label>Remaining</label>
            <span>₦{parseFloat(budget.remaining || 0).toLocaleString()}</span>
          </div>
        </div>

        {budget.categories && budget.categories.length > 0 && (
          <div className="budget-table-container">
            <table className="budget-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Budgeted</th>
                  <th>Spent</th>
                  <th>Remaining</th>
                  <th>% Used</th>
                </tr>
              </thead>
              <tbody>
                {budget.categories.map((category, index) => {
                  const percentUsed = category.budgeted > 0 
                    ? ((category.spent / category.budgeted) * 100).toFixed(1)
                    : 0;
                  return (
                    <tr key={index}>
                      <td>{category.name}</td>
                      <td>₦{parseFloat(category.budgeted || 0).toLocaleString()}</td>
                      <td>₦{parseFloat(category.spent || 0).toLocaleString()}</td>
                      <td>₦{parseFloat(category.remaining || 0).toLocaleString()}</td>
                      <td>
                        <div className="progress-bar">
                          <div 
                            className="progress-fill" 
                            style={{ width: `${Math.min(percentUsed, 100)}%` }}
                          />
                          <span>{percentUsed}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DivisionBudget;
