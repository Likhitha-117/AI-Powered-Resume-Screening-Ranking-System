import os
import shutil
import uuid
from typing import List
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from utils.text_processor import extract_text_from_pdf, extract_text_from_docx, clean_text
from models.ai_model import get_embeddings, calculate_similarity, extract_skills

app = FastAPI(title="AI Resume Screener API")

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads"
if not os.path.exists(UPLOAD_DIR):
    os.makedirs(UPLOAD_DIR)

# In-memory storage for results (for simplicity in this demo)
results_storage = {}

class AnalysisResult(BaseModel):
    filename: str
    score: float
    skills: List[str]

@app.get("/")
async def root():
    return {"message": "AI Resume Screening API is running"}

@app.post("/upload")
async def upload_resumes(files: List[UploadFile] = File(...)):
    """Upload multiple resumes and store them temporarily."""
    file_info = []
    for file in files:
        if not (file.filename.endswith(".pdf") or file.filename.endswith(".docx")):
            continue
        
        file_id = str(uuid.uuid4())
        file_path = os.path.join(UPLOAD_DIR, f"{file_id}_{file.filename}")
        
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        file_info.append({"id": file_id, "filename": file.filename, "path": file_path})
    
    return {"message": f"Successfully uploaded {len(file_info)} files", "files": file_info}

@app.post("/analyze")
async def analyze_resumes(jd_text: str = Form(...), file_paths: str = Form(...)):
    """
    Analyze uploaded resumes against the job description.
    file_paths is a comma-separated string of paths returned by /upload
    """
    if not jd_text.strip():
        raise HTTPException(status_code=400, detail="Job description cannot be empty")

    paths = file_paths.split(",")
    analysis_results = []

    # Process JD
    clean_jd = clean_text(jd_text)
    jd_embedding = get_embeddings(clean_jd)
    jd_skills = extract_skills(clean_jd)

    for path in paths:
        if not os.path.exists(path):
            continue
        
        filename = os.path.basename(path).split("_", 1)[1] if "_" in os.path.basename(path) else os.path.basename(path)
        
        # Extract text
        if path.endswith(".pdf"):
            resume_text = extract_text_from_pdf(path)
        elif path.endswith(".docx"):
            resume_text = extract_text_from_docx(path)
        else:
            continue

        clean_resume = clean_text(resume_text)
        resume_embedding = get_embeddings(clean_resume)
        
        # Calculate similarity (0 to 1)
        score = calculate_similarity(jd_embedding, resume_embedding)
        
        # Skill extraction
        resume_skills = extract_skills(clean_resume)
        matched_skills = [skill for skill in resume_skills if skill in jd_skills]
        
        analysis_results.append({
            "filename": filename,
            "score": round(score * 100, 2), # Convert to percentage
            "skills": resume_skills,
            "matched_skills": matched_skills
        })

    # Sort results by score descending
    analysis_results.sort(key=lambda x: x["score"], reverse=True)
    
    # Store results in memory with a unique session ID
    session_id = str(uuid.uuid4())
    results_storage[session_id] = analysis_results
    
    return {"session_id": session_id, "results": analysis_results}

@app.get("/results/{session_id}")
async def get_results(session_id: str):
    if session_id not in results_storage:
        raise HTTPException(status_code=404, detail="Results not found")
    return {"results": results_storage[session_id]}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
