from pydantic import BaseModel
from typing import Optional

class ComplaintFormData(BaseModel):
    # Customer Information
    customerName: Optional[str] = None
    complaintSource: Optional[str] = None

    # Product Information
    productName: Optional[str] = None
    productStrength: Optional[str] = None
    batchNumber: Optional[str] = None
    quantityAffected: Optional[str] = None
    manufacturingDate: Optional[str] = None
    expiryDate: Optional[str] = None

    # Complaint Information
    complaintType: Optional[str] = None
    complaintDate: Optional[str] = None
    complaintDescription: Optional[str] = None

class RiskAssessment(BaseModel):
    severity: str = "Minor"
    riskLevel: str = "Low"
    recommendedAction: str = "Log and file report"
    replacementRequired: str = "No"
    regulatoryNotification: str = "No"
    customerImpact: str = "Low"
    overallRiskScore: str = "2/10"

class ProcessResponse(BaseModel):
    formData: ComplaintFormData
    riskAssessment: RiskAssessment
    reply: str
