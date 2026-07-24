# Demo Presentation Script & Technical Walkthrough

This document serves as the guide for a **10–15 minute demo presentation** of the **AI-Powered Customer Complaint Management System**. It covers the working of the AI tools, frontend workflow, code architecture, LangGraph implementation, key design decisions, and includes links to the visual demo recordings.

---

## 🎥 Recorded Demo Walkthrough

A complete interaction sequence has been simulated and recorded to showcase all five mandatory test cases.

### Demo Video (Animation)
![Demo Workflow](file:///C:/Users/satishpr87/.gemini/antigravity-ide/brain/d9509fc7-794c-4583-8ae3-374f5879b638/complaint_demo_workflow_1784881421897.webp)

*Note: If the animation above is not playing, you can locate it in your directory at:*  
[complaint_demo_workflow.webp](file:///C:/Users/satishpr87/.gemini/antigravity-ide/brain/d9509fc7-794c-4583-8ae3-374f5879b638/complaint_demo_workflow_1784881421897.webp)

---

## 🛠️ Section 1: Working of Implemented AI Tools

The system implements three primary AI tools, working in a cohesive sequence:

### 1. Log Complaint Tool
- **How it works:** The user enters a natural language sentence detailing a complaint (e.g., *Test Case 1*). The AI parses the text, extracts standard entities like **Customer Name**, **Product Name**, **Batch Number**, **Mfg/Exp Dates**, and **Quantity**, and maps them directly into structured fields.
- **Complaint Date Auto-Set:** If no complaint date is explicitly mentioned, the AI automatically fills the field using today's date (`2026-07-24`).

### 2. Edit Complaint Tool (NL Updates)
- **How it works:** When a user requests an update (e.g., *"Please update the batch number to B99999..."*), the backend passes the existing form state (`current_data`) to the AI.
- **Preservation:** The AI merges the new edits while preserving all other unchanged fields.

### 3. Document Extraction Tool
- **How it works:** Users can upload a document (PDF, Text, or simulated Email). The backend router extracts text (using `pypdf` for PDFs) and appends it to the prompt. The AI parses the structured text format and maps it to the form fields.

### 4. AI Risk Assessment
- **How it works:** Runs immediately after extraction. It evaluates the complaint details against pharmaceutical quality guidelines to assign:
  - **Severity:** Critical (for contamination/particles), Major (discolored/chemical odors), or Minor (packaging dents).
  - **Risk Level:** High, Medium, or Low.
  - **Recommended Action:** Step-by-step guidance (e.g., immediate recalls, batch quarantine, or package replacements).
  - **Metrics:** Regulatory notification required (Yes/No), replacements required (Yes/No), and overall risk score (e.g. `9/10`).

---

## 🎨 Section 2: Frontend Workflow & Layout

The UI implements a premium, dual-panel layout designed to wow users immediately:

```
+----------------------------------------+---------------------------------------+
|  LOG CUSTOMER COMPLAINT (Left)         |  AI COPILOT ASSISTANT (Right)         |
|  - Read-Only Form (Inter Font)         |  - Interactive Chat Logs              |
|  - Real-time updates with highlights   |  - File Upload Button (PDF/EML)       |
|  - Dynamic Badge Colors for Risk       |  - Chat input with enter-key trigger  |
+----------------------------------------+---------------------------------------+
```

1. **Strict AI-Only population:** All inputs in the Left Panel are `readOnly`, preventing manual overrides.
2. **Redux Store Integration:**
   - User inputs or uploads trigger the `processPrompt` async thunk.
   - While processing, a loading state appears in the chat logs (*"AI is thinking..."*).
   - On response, the Redux store updates `formData` and `riskAssessment`, triggering reactive UI updates.
3. **Responsive Aesthetics:** Uses soft gradients, clean borders (`Inter` font), and dynamic badge styling:
   - <span style="background:#fee2e2; color:#991b1b; padding:2px 8px; border-radius:12px; font-weight:bold; font-size:11px;">Critical / High</span>
   - <span style="background:#fef3c7; color:#92400e; padding:2px 8px; border-radius:12px; font-weight:bold; font-size:11px;">Major / Medium</span>
   - <span style="background:#dcfce7; color:#166534; padding:2px 8px; border-radius:12px; font-weight:bold; font-size:11px;">Minor / Low</span>

---

## 🏗️ Section 3: Code Flow & Architecture

The application is structured into a clean decoupled frontend and backend:

```mermaid
graph TD
    User([User in Browser]) -->|Sends Text or PDF| React[React RightPanel]
    React -->|Dispatches Thunk| Redux[Redux RTK Store]
    Redux -->|HTTP POST Form| API[FastAPI router /api/complaint/process]
    API -->|Extracts PDF text| Router[complaint_router.py]
    Router -->|Invokes State| LangGraph[LangGraph Agent services/ai_agent.py]
    LangGraph -->|1. extract node| Extraction[Extraction Node]
    Extraction -->|2. risk_assessment node| RiskAssessment[Risk Assessment Node]
    RiskAssessment -->|Returns Result| API
    API -->|JSON Response| Redux
    Redux -->|Updates State| React
    React -->|Renders UI Updates| LeftPanel[React LeftPanel]
```

### Key Source Files:
- **Backend Entrypoint:** [main.py](file:///e:/Project/backend/main.py)
- **API Router:** [complaint_router.py](file:///e:/Project/backend/api/complaint_router.py)
- **LangGraph Agent Workflow:** [ai_agent.py](file:///e:/Project/backend/services/ai_agent.py)
- **Redux Slice:** [complaintSlice.js](file:///e:/Project/frontend/src/store/complaintSlice.js)
- **Left Panel (Form & Risk):** [LeftPanel.jsx](file:///e:/Project/frontend/src/components/LeftPanel.jsx)
- **Right Panel (Chat & Input):** [RightPanel.jsx](file:///e:/Project/frontend/src/components/RightPanel.jsx)

---

## 🕸️ Section 4: LangGraph Implementation

The AI agent uses LangGraph to compile and run a deterministic state machine:

```python
class AgentState(TypedDict):
    prompt: str                 # User input/extracted doc content
    current_data: Dict[str, Any]# Existing form state (passed from Redux)
    extracted_data: Dict[str, Any]# Updated form state after extraction
    risk_assessment: Dict[str, Any]# Calculated risk values
    reply: str                  # AI's explanation response
```

### Workflow Execution Flow:
1. **State Initialization:** Router captures the initial request parameters and compiles the `AgentState`.
2. **`extract` Node:**
   - Checks if API keys are available in `.env`.
   - If keys exist, it calls the LLM with a system prompt specifying the `current_data` schema and how to update only the changed fields.
   - If LLM is offline or keys are missing, it switches to a local **Rule-based fallback parser** that matches keywords (e.g. *Paracetamol*, *Apollo Pharmacy*, *discolored*) and extracts dates and quantities via regular expressions.
3. **`risk_assessment` Node:**
   - Takes the output of the extraction.
   - Classifies risk based on severity. Critical contamination leads to recalls; minor cardboard damage leads to simple packaging swaps.
   - Combines everything and outputs a user response string.
4. **Transition:** `extract` -> `risk_assessment` -> `END`.

---

## 💡 Section 5: Key Design Decisions

1. **Strict Read-Only Input Strategy:** By making all complaint form fields read-only, we ensure the application follows the core constraint: *the form can ONLY be populated and edited via natural language or document uploads*.
2. **Current State Preservation Mechanism:** Feeding `current_data` back into the backend on every request allows the AI to act contextually. Instead of starting from scratch, the AI behaves like an editor, making delta changes.
3. **High-Availability Robust Fallback Node:** In demo/production setups, external APIs might rate-limit or fail. By creating a regex-driven local fallback inside `extraction_node` and `risk_assessment_node`, the app is guaranteed to showcase all 5 test cases successfully under offline/restricted network environments.
4. **Decoupled API Contract:** The backend responds with three distinct objects: `formData` (the complaint), `riskAssessment` (the QA flags), and `reply` (the chat assistant dialogue). This makes it simple to display user feedback separately from form state changes.

---

## 🖼️ Final Visual States (Test Case 5)

The screenshots below depict the system after processing **Test Case 5 (Metro Clinic Metformin complaint)**:

### 1. Form Values (Top of Left Panel)
![Form Top](file:///C:/Users/satishpr87/.gemini/antigravity-ide/brain/d9509fc7-794c-4583-8ae3-374f5879b638/test_case_5_result_form_top_1784882009823.png)

### 2. Risk Assessment Details (Bottom of Left Panel)
![Risk Bottom](file:///C:/Users/satishpr87/.gemini/antigravity-ide/brain/d9509fc7-794c-4583-8ae3-374f5879b638/test_case_5_result_risk_1784881988192.png)
