import React, { useState, useEffect } from 'react';
import { productionService } from '../../services/productionService';
import { useNotification } from '../../context/NotificationContext';
import LoadingSpinner from '../common/LoadingSpinner';
import Modal from '../common/Modal';
import './QualityControl.css';

const QualityControl = () => {
  const { showError, showSuccess } = useNotification();
  const [qualityChecks, setQualityChecks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    result: 'passed',
    notes: ''
  });

  useEffect(() => {
    loadQualityChecks();
  }, []);

  const loadQualityChecks = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API call
      const mockChecks = [
        { id: '1', batchNumber: 'BATCH-001', productName: 'Product A', status: 'pending' },
        { id: '2', batchNumber: 'BATCH-002', productName: 'Product B', status: 'passed' }
      ];
      setQualityChecks(mockChecks);
    } catch (error) {
      showError('Failed to load quality control checks');
    } finally {
      setLoading(false);
    }
  };

  const openModal = (item) => {
    setSelectedItem(item);
    setFormData({ result: 'passed', notes: '' });
    setShowModal(true);
  };

  const handleSubmit = async () => {
    try {
      // await productionService.updateQualityControl(selectedItem.id, formData);
      showSuccess('Quality control check updated successfully');
      setShowModal(false);
      loadQualityChecks();
    } catch (error) {
      showError('Failed to update quality control check');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="quality-control">
      <h2>Quality Control</h2>
      
      <div className="quality-table-container">
        <table className="quality-table">
          <thead>
            <tr>
              <th>Batch Number</th>
              <th>Product</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {qualityChecks.map(item => (
              <tr key={item.id}>
                <td>{item.batchNumber}</td>
                <td>{item.productName}</td>
                <td>
                  <span className={`status-badge status-${item.status}`}>
                    {item.status}
                  </span>
                </td>
                <td>
                  <button className="btn btn-primary" onClick={() => openModal(item)}>
                    Check Quality
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={`Quality Control - ${selectedItem?.batchNumber}`}
      >
        <div className="quality-form">
          <div className="form-group">
            <label>Quality Result *</label>
            <select
              value={formData.result}
              onChange={(e) => setFormData({ ...formData, result: e.target.value })}
            >
              <option value="passed">Passed</option>
              <option value="failed">Failed</option>
            </select>
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows="4"
              placeholder="Add quality control notes..."
            />
          </div>

          <div className="form-actions">
            <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={handleSubmit}>
              Submit
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default QualityControl;
