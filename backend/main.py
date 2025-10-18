from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import numpy as np
from authi_engine import AuthiEngine
from clinical_bert import ClinicalBERTAnalyzer

app = FastAPI(title="SaluLink Chronic Treatment API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize AI engines
clinical_bert = ClinicalBERTAnalyzer()
authi_engine = AuthiEngine()

# Request/Response Models
class AnalysisRequest(BaseModel):
    notes: str

class ICDCode(BaseModel):
    code: str
    description: str

class AnalysisResponse(BaseModel):
    condition: str
    category: str
    confidence: float
    icdCodes: List[ICDCode]
    reasoning: Optional[str] = None

class ValidationRequest(BaseModel):
    condition: str
    icdCodes: List[str]
    treatments: dict
    medicines: List[dict]

@app.get("/")
async def root():
    return {
        "message": "SaluLink Chronic Treatment API",
        "version": "1.0.0",
        "powered_by": "Authi 1.0 & ClinicalBERT"
    }

@app.post("/api/analyze", response_model=AnalysisResponse)
async def analyze_notes(request: AnalysisRequest):
    """
    Analyze patient notes using ClinicalBERT to identify chronic conditions
    and map to ICD-10 codes using Authi 1.0
    """
    try:
        # Step 1: Use ClinicalBERT to analyze text and identify condition
        bert_result = clinical_bert.analyze_text(request.notes)
        
        # Step 2: Use Authi to map condition to ICD-10 codes
        icd_codes = authi_engine.get_icd_codes(
            bert_result['condition'],
            bert_result['category']
        )
        
        # Step 3: Return analysis result
        return AnalysisResponse(
            condition=bert_result['condition'],
            category=bert_result['category'],
            confidence=bert_result['confidence'],
            icdCodes=[
                ICDCode(code=code['code'], description=code['description'])
                for code in icd_codes
            ],
            reasoning=bert_result.get('reasoning')
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")

@app.post("/api/validate")
async def validate_claim(request: ValidationRequest):
    """
    Validate the complete claim using Authi 1.0 logic
    """
    try:
        # Validate ICD-10 codes match condition
        valid_codes = authi_engine.validate_icd_codes(
            request.condition,
            request.icdCodes
        )
        
        # Validate treatments are appropriate
        valid_treatments = authi_engine.validate_treatments(
            request.condition,
            request.treatments
        )
        
        # Validate medicines and check for plan coverage
        valid_medicines = authi_engine.validate_medicines(
            request.condition,
            request.medicines
        )
        
        return {
            "valid": all([valid_codes, valid_treatments, valid_medicines]),
            "validations": {
                "icd_codes": valid_codes,
                "treatments": valid_treatments,
                "medicines": valid_medicines
            }
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Validation failed: {str(e)}")

@app.get("/api/health")
async def health_check():
    """
    Health check endpoint
    """
    return {
        "status": "healthy",
        "clinical_bert": clinical_bert.is_loaded(),
        "authi_engine": authi_engine.is_loaded()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

