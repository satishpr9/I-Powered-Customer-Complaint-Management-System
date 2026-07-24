# Sample Test Cases for AI Copilot Assistant

Copy and paste these prompts directly into the **AI Copilot Assistant** chat input box to test the system capabilities.

---

### 🧪 Test Case 1: Initial Complaint Logging (Default Example)
**Prompt to Copy:**
```text
Apollo Pharmacy reported discolored capsules in Amoxicillin Capsules 500 mg. Batch number is B12345, MFG date 01/2025, EXP date 12/2026. Quantity affected is 250 bottles.
```
**Expected Outcome:**
- **Customer Name**: Apollo Pharmacy
- **Complaint Source**: Pharmacy / Retailer
- **Product Name**: Amoxicillin Capsules
- **Product Strength**: 500 mg
- **Batch Number**: B12345
- **Manufacturing Date**: 01/2025
- **Expiry Date**: 12/2026
- **Quantity Affected**: 250 bottles
- **Complaint Type**: Quality / Visual Defect
- **Risk Assessment**: Major / High Risk, Route to QA Investigation

---

### ✏️ Test Case 2: Natural Language Edit (Field Update)
*(Run this after Test Case 1)*
**Prompt to Copy:**
```text
Please update the batch number to B99999 and change the quantity affected to 500 bottles. Keep all other fields unchanged.
```
**Expected Outcome:**
- Updates **only** `Batch Number` (to `B99999`) and `Quantity Affected` (to `500 bottles`).
- Preserves Apollo Pharmacy, Amoxicillin, dates, and description.
- Recalculates AI Risk Assessment.

---

### 🚨 Test Case 3: Critical Contamination Complaint
**Prompt to Copy:**
```text
City Hospital ER reported severe foreign particles and black contamination inside Paracetamol 650mg Infusion IV bags. Batch PB-402, MFG 03/2025, EXP 03/2027. Affected quantity: 50 IV bags.
```
**Expected Outcome:**
- **Severity**: Critical
- **Risk Level**: High
- **Overall Risk Score**: 9/10 or 10/10
- **Replacement Required**: Yes
- **Next Action**: Immediate Recall & Stop Batch Distribution

---

### 📦 Test Case 4: Minor Packaging Defect
**Prompt to Copy:**
```text
MedPlus Pharmacy noticed slightly crushed outer cardboard cartons for Ibuprofen 400mg Tablets, Batch IB-881. The internal blister packs and medicine are undamaged. Affected: 10 boxes.
```
**Expected Outcome:**
- **Severity**: Minor
- **Risk Level**: Low
- **Overall Risk Score**: 2/10 or 3/10
- **Replacement Required**: No / Optional
- **Next Action**: Log complaint and issue standard replacement packaging

---

### 📄 Test Case 5: Document Extraction Text (Simulated Email Upload)
**Prompt to Copy:**
```text
SUBJECT: URGENT - Product Complaint from Metro Clinic
FROM: Dr. Sarah Jenkins (s.jenkins@metroclinic.org)
PRODUCT: Metformin Hydrochloride Extended Release 1000mg
BATCH: MET-7720-X
MFG DATE: 05/2024
EXP DATE: 05/2026
QUANTITY: 150 blister strips
DESCRIPTION: Patient reported strong chemical odor and crumbling tablets upon opening blister foil.
```
**Expected Outcome:**
- Auto-extracts metadata from email header layout into form fields.
- Auto-evaluates risk metrics.
