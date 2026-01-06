import React, { useState, useEffect } from 'react';
import { adminService } from '../../../services/adminService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './ApprovalWorkflow.css';

const ApprovalWorkflow = () => {
  const { showSuccess, showError } = useNotification();
  const [workflow, setWorkflow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadWorkflow();
  }, []);

  const loadWorkflow = async () => {
    try {
      setLoading(true);
      const response = await adminService.getApprovalWorkflow();
      setWorkflow(response.data);
    } catch (error) {
      showError('Failed to load approval workflow');
    } finally {
      setLoading(false);
    }
  };

  const handleAddStep = () => {
    setWorkflow(prev => ({
      ...prev,
      steps: [...(prev.steps || []), { level: (prev.steps?.length || 0) + 1, approverRole: '', required: true }]
    }));
  };

  const handleRemoveStep = (index) => {
    setWorkflow(prev => ({
      ...prev,
      steps: prev.steps.filter((_, i) => i !== index)
    }));
  };

  const handleStepChange = (index, field, value) => {
    setWorkflow(prev => ({
      ...prev,
      steps: prev.steps.map((step, i) => i === index ? { ...step, [field]: value } : step)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminService.updateApprovalWorkflow(workflow);
      showSuccess('Approval workflow updated successfully');
    } catch (error) {
      showError('Failed to update approval workflow');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!workflow) return <div>Workflow not available</div>;

  return (
    <div className="approval-workflow">
      <h2>Approval Workflow</h2>
      <form onSubmit={handleSubmit} className="workflow-form">
        <div className="workflow-steps">
          {workflow.steps?.map((step, index) => (
            <div key={index} className="workflow-step">
              <div className="step-header">
                <h4>Step {step.level || index + 1}</h4>
                <button type="button" className="btn-small btn-danger" onClick={() => handleRemoveStep(index)}>
                  Remove
                </button>
              </div>
              <div className="step-fields">
                <div className="form-group">
                  <label>Approver Role</label>
                  <input
                    type="text"
                    value={step.approverRole || ''}
                    onChange={(e) => handleStepChange(index, 'approverRole', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>
                    <input
                      type="checkbox"
                      checked={step.required || false}
                      onChange={(e) => handleStepChange(index, 'required', e.target.checked)}
                    />
                    Required
                  </label>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={handleAddStep}>
            + Add Step
          </button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Workflow'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ApprovalWorkflow;
