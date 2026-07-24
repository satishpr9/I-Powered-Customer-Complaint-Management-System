import json
from typing import Optional
from fastapi import APIRouter, Form, UploadFile, File
from services.ai_agent import complaint_agent

router = APIRouter(prefix="/api/complaint", tags=["complaint"])

@router.post("/process")
async def process_complaint(
    prompt: Optional[str] = Form(""),
    current_data: Optional[str] = Form("{}"),
    file: Optional[UploadFile] = File(None)
):
    try:
        parsed_current_data = json.loads(current_data) if current_data else {}
    except Exception:
        parsed_current_data = {}

    input_text = prompt or ""
    
    # Handle uploaded PDF or Email document text extraction
    if file:
        file_content = await file.read()
        extracted_text = ""
        
        if file.filename.lower().endswith('.pdf'):
            try:
                import io
                from pypdf import PdfReader
                reader = PdfReader(io.BytesIO(file_content))
                extracted_text = "\n".join([page.extract_text() for page in reader.pages if page.extract_text()])
            except Exception as e:
                print(f"Error parsing PDF: {e}")
                extracted_text = file_content.decode("utf-8", errors="ignore")
        else:
            extracted_text = file_content.decode("utf-8", errors="ignore")
            
        input_text += f"\nExtracted Document Content:\n{extracted_text}"

    initial_state = {
        "prompt": input_text,
        "current_data": parsed_current_data,
        "extracted_data": {},
        "risk_assessment": {},
        "reply": ""
    }

    result = complaint_agent.invoke(initial_state)

    return {
        "formData": result.get("extracted_data", {}),
        "riskAssessment": result.get("risk_assessment", {}),
        "reply": result.get("reply", "Processed prompt successfully.")
    }
