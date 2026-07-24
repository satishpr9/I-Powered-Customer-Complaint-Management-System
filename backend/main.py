import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from api.complaint_router import router as complaint_router

load_dotenv()

app = FastAPI(
    title="AI-Powered Customer Complaint Management API",
    description="Backend API powered by LangGraph to process pharmaceutical complaint logs, document extractions, and risk assessments.",
    version="1.0.0"
)

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(complaint_router)

@app.get("/")
def root():
    return {"message": "AI-Powered Customer Complaint Management API is active"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
