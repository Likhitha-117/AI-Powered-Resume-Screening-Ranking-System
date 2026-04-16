import docx
import os

def create_resume(filename, name, title, skills, experience):
    doc = docx.Document()
    doc.add_heading(name, 0)
    doc.add_paragraph(title, style='Subtitle')
    
    doc.add_heading('Skills', level=1)
    doc.add_paragraph(', '.join(skills))
    
    doc.add_heading('Experience', level=1)
    for exp in experience:
        doc.add_paragraph(exp, style='List Bullet')
    
    if not os.path.exists('samples'):
        os.makedirs('samples')
    
    path = os.path.join('samples', filename)
    doc.save(path)
    print(f"Created {path}")

# Resume 1: Data Scientist
create_resume(
    'resume_data_scientist.docx',
    'John Doe',
    'Senior Data Scientist',
    ['Python', 'Machine Learning', 'NLP', 'TensorFlow', 'SQL', 'Pandas', 'Scikit-learn'],
    [
        'Developed NLP models for sentiment analysis using Python and TensorFlow.',
        'Built automated data pipelines with Pandas and SQL.',
        'Collaborated with cross-functional teams to deploy ML models.'
    ]
)

# Resume 2: Web Developer
create_resume(
    'resume_web_developer.docx',
    'Jane Smith',
    'Full Stack Developer',
    ['React', 'Node.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
    [
        'Designed and implemented responsive web applications using React and Tailwind.',
        'Developed scalable microservices with Node.js and Express.',
        'Managed containerized deployments using Docker and Kubernetes.'
    ]
)
