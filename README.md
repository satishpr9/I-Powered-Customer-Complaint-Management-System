# AI-Powered Customer Complaint Management System

An advanced pharmaceutical customer complaint management web application that uses an AI Copilot to automatically populate and manage complaint forms. 

The application utilizes a **React + Redux Toolkit** frontend, a **FastAPI** backend, and a **LangGraph** AI agent workflow to parse, extract, edit, and evaluate quality complaints.

---

## 🚀 Key Features

### 1. AI Copilot Assistant (Log Complaint Tool)
- **Natural Language Extraction:** Users describe a complaint in natural language, and the AI agent automatically extracts fields (Customer Name, Product Name, Strength, Batch Number, Manufacturing Date, Expiry Date, Quantity, etc.).
- **Automatic Form Population:** Extracted details are mapped and auto-populated directly into the complaint form. Manual editing is restricted to enforce AI-only inputs.
- **Complaint Date Auto-Set:** If no complaint date is explicitly mentioned in the user prompt, the system automatically sets it to today's date.

### 2. Natural Language Editing (Delta updates)
- **State Preservation:** Users can update existing complaints using follow-up prompt directives (e.g., *"Please update the batch number to B99999 and change quantity to 500"*).
- **Intact Fields:** The AI edits only the modified fields, keeping all other previously extracted fields intact.

### 3. Document/Email Extraction
- **PDF & Text Parsing:** Users can upload official complaint documents or emails. The backend extracts the text content and feeds it directly into the LangGraph extraction pipeline to auto-populate the form.

### 4. Automated AI Risk Assessment
- **Severity Classification:** Automatically categorizes complaints as **Critical**, **Major**, or **Minor** based on the defect description.
- **Risk Evaluation:** Assesses overall risk level (High/Medium/Low) and computes an overall Risk Score (e.g., `9/10` for contamination, `8/10` for discolored capsules, or `2/10` for crushed carton boxes).
- **QA Next Action Routing:** Dynamically generates recommended actions for the Quality Assurance team (e.g., Immediate recalls, batch quarantines, or standard package replacements).
- **Secondary Flags:** Computes whether product replacements are required and if regulatory notification is needed.

---

## 🛠️ Technology Stack

- **Frontend:** React, Redux Toolkit, Lucide React, vanilla CSS, Google Font (Inter)
- **Backend:** FastAPI, Python, Uvicorn
- **AI Agent Workflow:** LangGraph, LangChain
- **LLM Integrations:** Grok API / Gemini API
- **Document Parsing:** PyPDF

---

## 📁 Project Structure

```text
├── backend/
│   ├── api/
│   │   └── complaint_router.py   # FastAPI routing & PDF text extraction
│   ├── models/
│   │   └── schemas.py            # Pydantic schemas for data validation
│   ├── services/
│   │   └── ai_agent.py           # LangGraph StateGraph, extraction & risk assessment nodes
│   ├── main.py                   # FastAPI app entrypoint
│   └── requirements.txt          # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── LeftPanel.jsx     # Read-only Form and Risk Assessment UI
│   │   │   └── RightPanel.jsx    # Interactive AI Copilot Chat panel
│   │   ├── store/
│   │   │   ├── complaintSlice.js # Redux actions, reducers, and async API thunk
│   │   │   └── store.js          # Redux store config
│   │   ├── App.jsx               # Application main layout
│   │   └── index.css             # Base CSS styles & responsive premium layout
│   ├── index.html
│   └── package.json
└── README.md                     # Project documentation
```

---

## ⚙️ Setup and Installation

### 1. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Activate your virtual environment:
   - On Windows:
     ```bash
     ..\venv\Scripts\activate
     ```
   - On macOS/Linux:
     ```bash
     source ../venv/bin/activate
     ```
3. Set your LLM API Keys in `.env`:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
4. Start the FastAPI server:
   ```bash
   python main.py
   ```
   The backend will start running on `http://localhost:8000`.

### 2. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install npm dependencies (if not already installed):
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The frontend will start running (typically on `http://localhost:5173` or `http://localhost:5174`).

---

## 🧪 Interactive Test Cases

Copy and paste these prompts directly into the **AI Copilot Assistant** chat input to test capabilities:

1. **Initial Complaint Logging:**
   > Apollo Pharmacy reported discolored capsules in Amoxicillin Capsules 500 mg. Batch number is B12345, MFG date 01/2025, EXP date 12/2026. Quantity affected is 250 bottles.
2. **NL Editing:**
   > Please update the batch number to B99999 and change the quantity affected to 500 bottles. Keep all other fields unchanged.
3. **Critical Contamination Assessment:**
   > City Hospital ER reported severe foreign particles and black contamination inside Paracetamol 650mg Infusion IV bags. Batch PB-402, MFG 03/2025, EXP 03/2027. Affected quantity: 50 IV bags.
4. **Minor Defect Assessment:**
   > MedPlus Pharmacy noticed slightly crushed outer cardboard cartons for Ibuprofen 400mg Tablets, Batch IB-881. The internal blister packs and medicine are undamaged. Affected: 10 boxes.
5. **Document Extraction:**
   Upload the `test_complaint.pdf` located in the root of the project to test PDF extraction.
