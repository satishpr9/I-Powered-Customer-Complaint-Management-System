import React from 'react';
import { useSelector } from 'react-redux';

export default function LeftPanel() {
  const { formData, riskAssessment } = useSelector((state) => state.complaint);

  return (
    <div className="panel left-panel">
      <div className="panel-header">
        <h2>Log Customer Complaint</h2>
        <span style={{ fontSize: '0.75rem', color: '#4f46e5', background: '#e0e7ff', padding: '0.2rem 0.6rem', borderRadius: '1rem', fontWeight: '600' }}>
          AI Managed Form
        </span>
      </div>

      <div className="panel-content">
        {/* Customer Information */}
        <div className="form-section">
          <h3>Customer Information</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Customer Name</label>
              <input type="text" value={formData.customerName || ''} readOnly placeholder="Populated by AI..." />
            </div>
            <div className="form-group">
              <label>Complaint Source</label>
              <input type="text" value={formData.complaintSource || ''} readOnly placeholder="Populated by AI..." />
            </div>
          </div>
        </div>

        {/* Product Information */}
        <div className="form-section">
          <h3>Product Information</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Product Name</label>
              <input type="text" value={formData.productName || ''} readOnly placeholder="Populated by AI..." />
            </div>
            <div className="form-group">
              <label>Product Strength</label>
              <input type="text" value={formData.productStrength || ''} readOnly placeholder="Populated by AI..." />
            </div>
            <div className="form-group">
              <label>Batch Number</label>
              <input type="text" value={formData.batchNumber || ''} readOnly placeholder="Populated by AI..." />
            </div>
            <div className="form-group">
              <label>Quantity Affected</label>
              <input type="text" value={formData.quantityAffected || ''} readOnly placeholder="Populated by AI..." />
            </div>
            <div className="form-group">
              <label>Manufacturing Date</label>
              <input type="text" value={formData.manufacturingDate || ''} readOnly placeholder="Populated by AI..." />
            </div>
            <div className="form-group">
              <label>Expiry Date</label>
              <input type="text" value={formData.expiryDate || ''} readOnly placeholder="Populated by AI..." />
            </div>
          </div>
        </div>

        {/* Complaint Information */}
        <div className="form-section">
          <h3>Complaint Information</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Complaint Type</label>
              <input type="text" value={formData.complaintType || ''} readOnly placeholder="Populated by AI..." />
            </div>
            <div className="form-group">
              <label>Complaint Date</label>
              <input type="text" value={formData.complaintDate || ''} readOnly placeholder="Populated by AI..." />
            </div>
            <div className="form-group full-width">
              <label>Complaint Description</label>
              <textarea rows={3} value={formData.complaintDescription || ''} readOnly placeholder="Populated by AI..." />
            </div>
          </div>
        </div>

        {/* AI Risk Assessment - Placed below Complaint Form */}
        <div className="form-section" style={{ marginTop: '1.5rem', borderTop: '1px solid #e2e8f0', paddingTop: '1.25rem' }}>
          <h3>AI Risk Assessment</h3>
          <div className="risk-grid" style={{ padding: 0, marginTop: '0.75rem' }}>
            <div className="risk-metric">
              <span className="risk-label">Severity</span>
              <span className={`badge ${riskAssessment.severity?.toLowerCase()}`}>
                {riskAssessment.severity}
              </span>
            </div>
            <div className="risk-metric">
              <span className="risk-label">Risk Level</span>
              <span className={`badge ${riskAssessment.riskLevel?.toLowerCase()}`}>
                {riskAssessment.riskLevel}
              </span>
            </div>
            <div className="risk-metric">
              <span className="risk-label">Overall Risk Score</span>
              <span className="risk-value" style={{ color: '#4f46e5' }}>{riskAssessment.overallRiskScore}</span>
            </div>
            <div className="risk-metric">
              <span className="risk-label">Replacement Required</span>
              <span className="risk-value">{riskAssessment.replacementRequired}</span>
            </div>
            <div className="risk-metric">
              <span className="risk-label">Regulatory Notification</span>
              <span className="risk-value">{riskAssessment.regulatoryNotification}</span>
            </div>
            <div className="risk-metric">
              <span className="risk-label">Customer Impact</span>
              <span className="risk-value">{riskAssessment.customerImpact}</span>
            </div>
            <div className="risk-metric" style={{ gridColumn: '1 / -1' }}>
              <span className="risk-label">Next Recommended Action</span>
              <span className="risk-value" style={{ color: '#4338ca' }}>{riskAssessment.recommendedAction}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
