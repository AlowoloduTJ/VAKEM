import React, { useState, useEffect } from 'react';
import { warehouseService } from '../../services/warehouseService';
import { useNotification } from '../../context/NotificationContext';
import LoadingSpinner from '../common/LoadingSpinner';
import PrintButton from '../common/PrintButton';
import './InventoryValuation.css';

const InventoryValuation = () => {
  const { showError } = useNotification();
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalValue, setTotalValue] = useState(0);

  useEffect(() => {
    loadInventory();
  }, []);

  const loadInventory = async () => {
    try {
      setLoading(true);
      const response = await warehouseService.getInventory();
      const items = response.data.items || [];
      setInventory(items);
      
      const total = items.reduce((sum, item) => {
        return sum + (parseFloat(item.quantity) * parseFloat(item.unitPrice));
      }, 0);
      setTotalValue(total);
    } catch (error) {
      showError('Failed to load inventory valuation');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="inventory-valuation">
      <div className="valuation-header">
        <h2>Inventory Valuation</h2>
        <PrintButton />
      </div>

      <div className="valuation-summary">
        <div className="summary-card">
          <h3>Total Inventory Value</h3>
          <p className="total-amount">₦{totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
        </div>
        <div className="summary-card">
          <h3>Total Items</h3>
          <p className="total-count">{inventory.length}</p>
        </div>
      </div>

      <div className="valuation-table-container">
        <table className="valuation-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Quantity</th>
              <th>Unit Price</th>
              <th>Total Value</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map(item => {
              const itemValue = parseFloat(item.quantity) * parseFloat(item.unitPrice);
              return (
                <tr key={item.id}>
                  <td>{item.code}</td>
                  <td>{item.name}</td>
                  <td>{item.quantity} {item.unit}</td>
                  <td>₦{parseFloat(item.unitPrice).toLocaleString()}</td>
                  <td className="value-cell">₦{itemValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryValuation;
