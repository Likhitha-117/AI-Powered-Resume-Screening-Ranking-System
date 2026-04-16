import os
from utils.text_processor import extract_text_from_docx, clean_text
from models.ai_model import get_embeddings, calculate_similarity, extract_skills

def test_pipeline():
    print("--- Starting Local Pipeline Test ---")
    
    # 1. Mock Job Description
    jd_text = """
    We are looking for a Data Scientist with experience in Python, Machine Learning, and NLP.
    Knowledge of SQL and Pandas is required.
    """
    clean_jd = clean_text(jd_text)
    jd_embedding = get_embeddings(clean_jd)
    jd_skills = extract_skills(clean_jd)
    print(f"JD Skills detected: {jd_skills}")

    # 2. Process Sample Resumes
    samples_dir = 'samples'
    resumes = [f for f in os.listdir(samples_dir) if f.endswith('.docx')]
    
    results = []
    for resume_file in resumes:
        print(f"Processing {resume_file}...")
        path = os.path.join(samples_dir, resume_file)
        text = extract_text_from_docx(path)
        clean_resume = clean_text(text)
        
        # AI Ranking
        resume_embedding = get_embeddings(clean_resume)
        score = calculate_similarity(jd_embedding, resume_embedding)
        
        # Skill extraction
        resume_skills = extract_skills(clean_resume)
        matched_skills = [skill for skill in resume_skills if skill in jd_skills]
        
        results.append({
            "filename": resume_file,
            "score": round(score * 100, 2),
            "matched_skills": matched_skills
        })

    # 3. Display Results
    results.sort(key=lambda x: x["score"], reverse=True)
    print("\n--- Final Rankings ---")
    for i, res in enumerate(results):
        print(f"{i+1}. {res['filename']} - Score: {res['score']}%")
        print(f"   Matched Skills: {res['matched_skills']}")

if __name__ == "__main__":
    test_pipeline()
