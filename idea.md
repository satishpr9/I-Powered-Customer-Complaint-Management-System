AI-Powered Customer Complaint Management System
Technical Challenge Requirements

Project Objective
-----------------
Build a web application that uses an AI Copilot to automatically populate a pharmaceutical customer complaint form. The complaint form must NEVER be filled manually. All data should be entered or updated through the AI assistant using natural language or document extraction.

Mandatory Technology Stack
--------------------------
Frontend
- React
- Redux Toolkit (State Management)

Backend
- Python
- FastAPI

AI Framework
- LangGraph

LLM
- Grok API
- Gemini

Database
- PostgreSQL or MySQL

Font
- Google Font: Inter

--------------------------------------------------
Application Layout
--------------------------------------------------

+---------------------------------------------------------------+
| Log Customer Complaint | AI Copilot Assistant                |
| (Left Panel)           | (Right Panel)                       |
+---------------------------------------------------------------+

Left Panel
- Complaint Form

Right Panel
- AI Chat Assistant
- AI Risk Assessment

The complaint form must only be populated through the AI assistant.

==================================================
FEATURE 1: Log Complaint Tool (Mandatory)
==================================================

The AI assistant works like ChatGPT.

Example Prompt

"Apollo Pharmacy reported discolored capsules in Amoxicillin Capsules 500 mg."

The AI should:

1. Understand the complaint.
2. Extract all available information.
3. Populate the complaint form automatically.
4. Generate the AI Risk Assessment.

Example extracted fields

Customer Information
- Complaint Source
- Customer Name
- Origin
- Customer Details

Product Information
- Product Name
- Product Strength
- Product Grade
- Batch Number
- Manufacturing Date
- Expiry Date
- Quantity Affected

Complaint Information
- Complaint Type
- Complaint Date
- Complaint Description

==================================================
AI Risk Assessment (Mandatory)
==================================================

The AI must reason about the complaint and generate:

- Severity
  - Critical
  - Major
  - Minor

- Risk Level
  - High
  - Medium
  - Low

- Recommended Action

Example

Severity:
Major

Next Action:
Route to QA Investigation

Replacement Required:
Yes

Regulatory Notification:
No

Customer Impact:
Medium

Overall Risk Score:
8/10

==================================================
FEATURE 2: Edit Complaint Tool (Mandatory)
==================================================

Users should be able to modify an existing complaint using natural language.

Example


The AI should:

- Update only the changed fields.
- Preserve every other complaint field.
- Recalculate the AI Risk Assessment if necessary.

==================================================
FEATURE 3: Document Extraction Tool (Mandatory)
==================================================

Users can upload:

- PDF
- Email Document

The AI extracts complaint information automatically.

Example document contains

- Product Name
- Product Strength
- Product Grade
- Batch Number
- Manufacturing Date
- Expiry Date
- Quantity
- Complaint Description

The AI then:

- Populates the complaint form.
- Generates the AI Risk Assessment.

==================================================
Natural Language Editing After Upload
==================================================

Even after document extraction, users can continue editing using AI.

Example


The AI updates only those fields while keeping everything else unchanged.

==================================================
Expected AI Workflow
==================================================

User Prompt
      │
      ▼
LangGraph Agent
      │
      ▼
Extract Complaint Information
      │
      ▼
Validate Data
      │
      ▼
Generate Structured JSON
      │
      ▼
Populate Complaint Form
      │
      ▼
AI Risk Assessment
      │
      ▼
Display Updated Form

==================================================
Core AI Capabilities
==================================================

1. Extract structured data from free-text prompts.
2. Auto-fill the complaint form.
3. Perform AI-based risk assessment.
4. Update complaints using natural language.
5. Extract complaint details from uploaded PDFs/emails.
6. Allow further AI-driven edits after document extraction.
7. Preserve unchanged fields during updates.
8. Recalculate the risk assessment whenever complaint data changes.

==================================================
Deliverable
==================================================

A fully functional web application demonstrating:

✓ AI-based complaint logging
✓ AI auto-fill of complaint form
✓ AI-generated risk assessment
✓ AI-based complaint editing
✓ PDF/Email document extraction
✓ Natural language updates after extraction
✓ React + Redux frontend
✓ FastAPI backend
✓ LangGraph AI workflow
✓ Grok/Gemini integration
✓ PostgreSQL/MySQL database