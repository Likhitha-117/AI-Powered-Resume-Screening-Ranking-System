from sentence_transformers import SentenceTransformer, util
import numpy as np

# Load a lightweight, high-quality model
# This will download the model on the first run
model = SentenceTransformer('all-MiniLM-L6-v2')

# Common skills for extraction (expandable list)
SKILL_KEYWORDS = [
    "python", "java", "javascript", "typescript", "react", "angular", "vue",
    "nodejs", "express", "fastapi", "flask", "django", "mongodb", "postgresql",
    "sql", "mysql", "docker", "kubernetes", "aws", "azure", "gcp", "machine learning",
    "deep learning", "nlp", "tensorflow", "pytorch", "scikit-learn", "pandas",
    "numpy", "c++", "c#", "go", "rust", "php", "laravel", "html", "css",
    "tailwind", "bootstrap", "graphql", "rest api", "git", "jenkins", "ci/cd"
]

def get_embeddings(text):
    """Generate embeddings for the given text."""
    return model.encode(text, convert_to_tensor=True)

def calculate_similarity(jd_embedding, resume_embedding):
    """Calculate cosine similarity between JD and resume embeddings."""
    score = util.cos_sim(jd_embedding, resume_embedding)
    return float(score[0][0])

def extract_skills(text):
    """Extract skills from text based on a predefined list."""
    found_skills = []
    text_lower = text.lower()
    for skill in SKILL_KEYWORDS:
        # Use regex or simple search; word boundary check recommended
        if f" {skill} " in f" {text_lower} " or f" {skill}\n" in f" {text_lower} " or f" {skill}," in f" {text_lower} ":
            found_skills.append(skill.capitalize())
    return list(set(found_skills))
