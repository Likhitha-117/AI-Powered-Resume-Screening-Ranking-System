# AI-Powered Resume Screening & Ranking System
## Project Documentation

**Project Title:** AI-Powered Resume Screening & Ranking System
**Technology Domain:** Artificial Intelligence | Natural Language Processing | Full Stack Web Development
**Document Type:** Project Report / Technical Documentation

---

## Table of Contents

1. Project Overview
2. Objectives
3. Technologies Used
4. System Architecture
5. Working Methodology
6. Features Implemented
7. User Interface Description
8. Installation and Setup
9. How to Run the Project
10. Sample Output
11. Advantages
12. Limitations
13. Future Enhancements
14. Conclusion

---

## 1. Project Overview

### Problem Statement

In today's competitive job market, organizations frequently receive hundreds or even thousands of resumes for a single job opening. The traditional approach to screening these resumes is entirely manual — a recruiter must read through each document, compare it to the job description, and decide whether the candidate is a good fit. This process is:

- **Time-consuming:** Screening hundreds of resumes can take days or even weeks.
- **Subjective:** Different recruiters may evaluate the same resume differently based on their own bias or preferences.
- **Error-prone:** Important candidates may be overlooked due to human fatigue or oversight.
- **Costly:** Manual screening requires significant human resources and slows down the hiring pipeline.

### Solution

This project presents an **AI-Powered Resume Screening & Ranking System** — a full-stack web application that uses the power of modern Natural Language Processing (NLP) and deep learning to automatically analyze resumes and rank candidates based on their relevance to a given job description.

The system leverages **Sentence-BERT**, a powerful pre-trained transformer-based model, to understand the semantic meaning of text — not just the presence of keywords. This means it can tell that a resume mentioning "building predictive models" is relevant to a job description asking for "machine learning experience," even without an exact keyword match.

The recruiter simply:
1. Pastes the job description into the application.
2. Uploads the candidate resumes (PDF or DOCX format).
3. Clicks "Analyze & Rank."
4. Views the ranked results instantly on a visual dashboard.

This dramatically reduces screening time from days to seconds and removes human bias from the initial screening phase.

---

## 2. Objectives

The primary objectives of this project are:

- **To automate the resume screening process** by replacing manual reading with AI-based text analysis.
- **To rank candidates objectively** using semantic similarity scores calculated between the job description and each resume.
- **To extract relevant skills** from both the job description and resumes, and highlight which candidate skills match the job requirements.
- **To provide a modern, intuitive dashboard** where recruiters can view, filter, sort, and export results without any technical knowledge.
- **To improve hiring efficiency** by reducing the time-to-screen from days to seconds.
- **To reduce human bias** in the initial screening phase by relying on quantitative AI scores rather than subjective human judgment.
- **To build a production-ready, maintainable application** with a clean code structure that can be deployed easily.

---

## 3. Technologies Used

### 3.1 Frontend

**React.js (with Vite)**
React is a popular JavaScript library for building user interfaces. It allows building reusable UI components that update dynamically without full page reloads. Vite is used as the build tool, providing an extremely fast development server and optimized production builds.

**Tailwind CSS**
Tailwind CSS is a utility-first CSS framework that allows building modern, responsive layouts quickly without writing custom CSS from scratch. The entire UI of this project — including the glassmorphism cards, sidebar, progress bars, and tables — is built using Tailwind utility classes.

**Lucide React**
Lucide React provides a comprehensive set of clean, consistent SVG icons used throughout the interface for visual clarity (upload icons, dashboard icons, filter icons, etc.).

**Axios**
Axios is a promise-based HTTP client for making API calls from the React frontend to the FastAPI backend.

**React Dropzone**
React Dropzone is used to implement the drag-and-drop file upload zone for uploading resumes.

---

### 3.2 Backend

**Python**
Python is chosen for the backend due to its rich ecosystem of AI and data processing libraries.

**FastAPI**
FastAPI is a modern, high-performance Python web framework for building APIs. It is used to create the REST API endpoints for file upload, resume analysis, and result retrieval. FastAPI automatically generates interactive API documentation (Swagger UI) at `/docs`.

**Uvicorn**
Uvicorn is the ASGI server used to run the FastAPI application. It is lightweight, asynchronous, and production-ready.

---

### 3.3 AI / Machine Learning

**Sentence-Transformers (Sentence-BERT)**
The core AI engine of the project. Sentence-BERT (SBERT) is a modification of the BERT transformer model that generates semantically meaningful sentence embeddings — fixed-size numerical vectors representing the meaning of text.

The specific model used is **`all-MiniLM-L6-v2`**, chosen for its excellent balance of:
- High accuracy in semantic similarity tasks.
- Small model size (~90MB), making it fast and feasible to run on CPU.
- No training required — it is a pre-trained model used directly for inference.

**Cosine Similarity (via scikit-learn / sentence-transformers util)**
Used to mathematically compute the similarity between the job description embedding and each resume embedding. The score is converted to a 0–100% percentage for the recruiter.

---

### 3.4 File Processing Libraries

**pdfplumber**
A Python library for extracting text from PDF files. It handles complex PDF layouts and returns clean extracted text.

**python-docx**
A Python library for reading and creating Microsoft Word (.docx) documents. It is used to extract paragraph-by-paragraph text from DOCX resumes.

---

### 3.5 Other Libraries

| Library | Purpose |
|---|---|
| pandas | Data manipulation, result structuring |
| numpy | Numerical operations for embeddings |
| python-multipart | Handling multipart form data for file uploads in FastAPI |
| re (built-in) | Regular expressions for text cleaning |
| uuid (built-in) | Generating unique session IDs |
| os, shutil (built-in) | File system operations |

---

## 4. System Architecture

The system is divided into two distinct layers — the **Frontend (Client)** and the **Backend (Server)** — that communicate via REST API calls over HTTP.

```
+-------------------+        HTTP Request        +-------------------+
|                   |  ----------------------->  |                   |
|   React Frontend  |                            |   FastAPI Backend |
|   (Vite, Port     |  <-----------------------  |   (Python,        |
|    5173)          |        JSON Response        |    Port 8000)     |
+-------------------+                            +---------+---------+
                                                           |
                                                           |
                              +----------------------------+---------------------------+
                              |                            |                           |
                    +---------+---------+      +-----------+---------+     +-----------+--------+
                    |  Text Extractor   |      |  Sentence-BERT AI   |     |   Skill Extractor  |
                    |  (pdfplumber,     |      |  (all-MiniLM-L6-v2) |     |  (Keyword Matching)|
                    |   python-docx)    |      |  Cosine Similarity  |     |                    |
                    +-------------------+      +---------------------+     +--------------------+
```

### Workflow Overview

1. **User Interface (Frontend):** The recruiter interacts with a modern web application running in the browser.
2. **File Upload:** Resumes (PDF/DOCX) and the job description text are submitted to the backend via HTTP POST requests.
3. **Text Extraction:** The backend extracts raw text from each uploaded resume file.
4. **Preprocessing:** Extracted text is cleaned by removing special characters, extra whitespace, and converting to lowercase.
5. **Embedding Generation:** Both the job description text and each cleaned resume text are passed through the Sentence-BERT model, which converts them into high-dimensional numerical vectors (embeddings).
6. **Similarity Calculation:** Cosine similarity is computed between the job description embedding and each resume embedding, yielding a score between 0 (completely unrelated) and 1 (identical meaning).
7. **Skill Extraction:** A predefined dictionary of 40+ common technical skills is checked against the resume and job description text to find matched skills.
8. **Ranking:** All candidates are sorted in descending order by their similarity score.
9. **Response:** The ranked results (filename, score, matched skills) are returned as a JSON response to the frontend.
10. **Dashboard Display:** The frontend renders the results on a visually rich dashboard with progress bars, skill badges, and a top-candidate highlight card.

---

## 5. Working Methodology

### Step 1: File Upload

When the recruiter submits files and a job description, the frontend sends two sequential API requests:

- **POST /upload** — Sends the resume files as multipart form data. The backend saves them temporarily in the `uploads/` directory with unique UUID-prefixed filenames.
- **POST /analyze** — Sends the job description text and the file paths returned from the upload step.

The `/upload` endpoint validates that only `.pdf` or `.docx` files are accepted. Any other file type is silently skipped, and the error is communicated back to the user.

---

### Step 2: Text Extraction

Once the backend receives the file paths, it identifies each file's type by its extension and calls the appropriate extraction function:

- **For PDF files:** `pdfplumber.open()` is used to open the document. The library iterates through each page and calls `page.extract_text()` to retrieve the text content. All pages are joined with newline characters to form the complete document text.

- **For DOCX files:** `docx.Document()` loads the Word file. The library then iterates through all paragraphs in the document and concatenates their text. This covers the main body content of the Word document.

If a file is corrupt or unreadable, the extraction function returns an empty string and an error is logged — the system continues processing the remaining resumes gracefully.

---

### Step 3: Text Preprocessing

Raw text extracted from resumes often contains noise — special characters, excessive whitespace, inconsistent casing, symbols, and formatting artifacts. These can negatively affect the quality of the AI embeddings.

The cleaning process involves:

1. **Removing special characters:** All non-alphanumeric characters (punctuation, symbols, brackets) are replaced with a space using a regular expression: `re.sub(r'[^\w\s]', ' ', text)`.
2. **Collapsing whitespace:** Multiple consecutive spaces or newlines are reduced to a single space: `re.sub(r'\s+', ' ', text).strip()`.
3. **Lowercasing:** The entire text is converted to lowercase to ensure consistent matching.

The result is clean, normalized text ready for the AI model.

---

### Step 4: Embedding Generation

This is the core AI step. The cleaned text (both the job description and each resume) is passed through the Sentence-BERT model.

**How Sentence-BERT works:**
- BERT (Bidirectional Encoder Representations from Transformers) is a transformer-based model trained on massive text corpora to understand language in context.
- Standard BERT requires comparing two sentences simultaneously, which is computationally expensive for large-scale comparisons.
- Sentence-BERT modifies this by using siamese and triplet network structures to derive fixed-size sentence embeddings that can be compared independently.
- The result is a 384-dimensional vector for each piece of text (for the `all-MiniLM-L6-v2` model).

**What embeddings represent:**
- Texts with similar meaning will have embeddings that are close together in this 384-dimensional space — even if the exact words differ.
- For example, "machine learning engineer" and "AI developer" will have similar embeddings because BERT has learned their semantic relationship.

---

### Step 5: Similarity Calculation

Once we have embeddings for the job description and each resume, we calculate how "similar" they are using **cosine similarity**.

**What is cosine similarity?**
Cosine similarity measures the angle between two vectors. If two vectors point in the same direction (angle = 0°), the cosine similarity = 1 (identical). If they are perpendicular (angle = 90°), similarity = 0 (completely unrelated).

**Formula:**

```
cosine_similarity(A, B) = (A · B) / (||A|| × ||B||)
```

Where:
- `A · B` is the dot product of vectors A and B
- `||A||` and `||B||` are the magnitudes of the vectors

The resulting value ranges from 0 to 1. This is multiplied by 100 to give a percentage score that is easy for recruiters to interpret.

The `util.cos_sim()` function from the `sentence-transformers` library handles this calculation efficiently using PyTorch tensors.

---

### Step 6: Ranking Algorithm

After computing the similarity score for every resume, the backend compiles all results into a list of dictionaries, each containing:
- `filename`: The original resume file name
- `score`: The similarity score as a percentage (0–100%)
- `skills`: All skills extracted from the resume text
- `matched_skills`: Skills that appear in both the job description and the resume

This list is sorted in **descending order** using Python's built-in `sort()` method:

```python
results.sort(key=lambda x: x["score"], reverse=True)
```

The sorted results are stored in an in-memory dictionary with a unique session ID and returned as the API response.

---

## 6. Features Implemented

### Core Features

| Feature | Description |
|---|---|
| Resume Upload | Drag-and-drop interface accepting multiple PDF/DOCX files simultaneously |
| Job Description Input | Large text area for pasting the job description |
| AI-Based Ranking | Semantic similarity scoring using Sentence-BERT |
| Score Visualization | Color-coded progress bars showing match percentage for each candidate |
| Skill Extraction | Detects 40+ technical skills from resumes and job description |
| Matched Skill Highlighting | Shows which skills from the JD are matched in each resume |
| Top Candidate Highlight | Gold-highlighted card prominently displaying the best match |
| Sorting | Toggle ascending/descending sort by score with a single click |
| Score Filtering | Slider to filter candidates below a chosen score threshold |
| Name Search | Real-time search filter for candidate filenames |
| CSV Export | One-click download of ranked results as a CSV report |
| Error Handling | Meaningful messages for invalid files, empty inputs, and backend errors |
| Loading Animations | Spinner overlay with descriptive messages during upload and AI processing |
| Responsive Design | Works on both desktop and mobile screen sizes |

---

## 7. User Interface Description

### 7.1 Overall Layout

The application follows a **two-panel layout**:

- **Left Panel (Sidebar):** A dark-themed glassmorphism sidebar for navigation. Contains icons and labels for "Screen Resumes" and "Results Dashboard." The Results Dashboard link is disabled until at least one analysis has been performed. The sidebar can be collapsed to icon-only mode.
- **Right Panel (Main Content):** A light, airy main content area with a blurred sticky header showing the current page title. Content is wrapped in glass-effect cards with soft shadows.

### 7.2 Upload Page

The upload page contains two main sections:

**Job Description Section:**
A full-width glass card containing a large textarea where the recruiter pastes the job description. The textarea has a focus ring animation to indicate active state.

**Resume Upload Section:**
A glass card with a large dashed-border dropzone. Recruiters can either drag and drop files directly onto this zone or click it to open the file picker. As files are added, they appear in a neat grid below the dropzone showing filename and a remove button. Accepted formats are PDF and DOCX only.

**Analyze Button:**
A prominent call-to-action button at the bottom. It is disabled until both a job description and at least one file are provided. When clicked, a loading overlay appears with a spinning loader and descriptive status messages ("Uploading..." then "AI Analyzing...").

### 7.3 Results Dashboard

The results page is divided into four visual areas:

**Top Candidate Card:**
A highlighted card at the top with a golden left border and a large trophy icon watermark in the background. It shows the top-ranked candidate's name, their top matched skills as badges, and their score as a large prominent number.

**Controls Bar:**
Contains a search bar for filtering by filename, a range slider for setting a minimum score threshold, and an "Export Report" button that downloads results as a CSV file.

**Rankings Table:**
A full-width table with alternating row hover effects. Each row shows:
- Rank number (with gold styling for #1)
- Resume filename
- An animated progress bar with the percentage score, color-coded green (>80%), blue (>50%), or amber (<50%)
- Skill badges for matched skills
- Status label ("High Potential", "Consider", or "Low Match")

---

## 8. Installation and Setup

> **Prerequisites:**
> - Python 3.9 or higher installed
> - Node.js v16 or higher installed
> - pip (Python package manager)
> - npm (Node package manager)

---

### 8.1 Backend Setup

**Step 1:** Open a terminal and navigate to the backend directory.

```
cd "AI-powered Resume Screening & Ranking System/backend"
```

**Step 2:** Create a Python virtual environment (recommended).

```
python -m venv venv
```

**Step 3:** Activate the virtual environment.

On Windows:
```
venv\Scripts\activate
```

On macOS/Linux:
```
source venv/bin/activate
```

**Step 4:** Install all Python dependencies.

```
pip install -r requirements.txt
```

> **Note:** This will download and install all required libraries including `sentence-transformers`, `fastapi`, `pdfplumber`, `python-docx`, `torch`, and others. The first run will also download the `all-MiniLM-L6-v2` model (~90MB) from HuggingFace Hub automatically.

**Step 5:** Start the FastAPI backend server.

```
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

The backend will be available at: `http://localhost:8000`
Interactive API docs will be at: `http://localhost:8000/docs`

---

### 8.2 Frontend Setup

**Step 1:** Open a new terminal and navigate to the frontend directory.

```
cd "AI-powered Resume Screening & Ranking System/frontend"
```

**Step 2:** Install all Node.js dependencies.

```
npm install
```

**Step 3:** Start the Vite development server.

```
npx vite --port 5173
```

The frontend will be available at: `http://localhost:5173`

---

## 9. How to Run the Project

Follow these steps in order every time you want to use the application:

**Step 1: Start the Backend**
```
cd backend
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```
Wait until you see: `INFO: Application startup complete.`

**Step 2: Start the Frontend**
Open a second terminal window:
```
cd frontend
npx vite --port 5173
```
Wait until you see: `VITE ready in XXX ms — Local: http://localhost:5173/`

**Step 3: Open the Application**
Open your web browser and go to:
```
http://localhost:5173
```

**Step 4: Use the Application**
1. Paste the job description into the "Job Description" text area.
2. Drag and drop your resume files (PDF or DOCX) into the upload zone, or click the zone to browse for files.
3. Click the "Analyze & Rank" button.
4. Wait for the AI to process the resumes (a loading overlay will be shown).
5. The Results Dashboard will appear automatically with the ranked candidates.

**Step 5: Explore Results**
- View the top candidate highlighted in gold at the top of the results page.
- Use the score slider to filter candidates below a minimum score.
- Use the search bar to find a specific candidate by filename.
- Click the score column header to toggle ascending/descending sort order.
- Click "Export Report" to download the rankings as a CSV file.

---

## 10. Sample Output

When a recruiter uploads two resumes for a Data Science role, the system might produce the following output:

**Ranking Results:**

| Rank | Filename | Score | Matched Skills | Status |
|---|---|---|---|---|
| #1 | resume_data_scientist.docx | 70.08% | Python, Machine Learning, NLP, SQL, Pandas | High Potential |
| #2 | resume_web_developer.docx | 16.11% | — | Low Match |

**Top Candidate Card:**
A prominent highlighted card shows "resume_data_scientist.docx" as the best match with a score of 70.08%, and displays the matched skills as green badges.

**Progress Bars:**
Each row in the table shows a color-coded progress bar:
- Green bar (70.08%) for the data scientist
- Amber bar (16.11%) for the web developer

**CSV Export:**
A downloaded file named `resume_rankings.csv` containing columns: Filename, Score, Skills Matched.

---

## 11. Advantages

- **Speed:** Reduces resume screening time from hours/days to seconds, regardless of the number of resumes.
- **Objectivity:** The AI assigns scores based purely on text semantics, removing personal bias from the initial shortlisting process.
- **Scalability:** The system can process any number of resumes at once. There is no upper limit imposed by the application.
- **Semantic Understanding:** Unlike simple keyword matching, Sentence-BERT understands context and semantic similarity. A resume saying "built neural network models" is recognized as relevant to a JD asking for "deep learning experience."
- **No Training Required:** The system uses a pre-trained model that works out-of-the-box. No labeled data or training infrastructure is needed.
- **User-Friendly:** The modern, clean UI requires no technical knowledge. Any recruiter can use it from day one.
- **Export Capability:** Results can be exported as a CSV report and shared with the hiring team.

---

## 12. Limitations

- **Text Quality Dependency:** The quality of extracted text directly affects the accuracy of the ranking. Scanned PDF files (image-based), poorly formatted documents, or resumes with complex tables/graphics may yield inaccurate text extraction and therefore lower accuracy scores.
- **Language Dependency:** The system is optimized for English-language resumes. Resumes in other languages may not be ranked accurately.
- **Model Boundaries:** Sentence-BERT, while powerful, still has limits to its semantic understanding. Very domain-specific jargon or abbreviations may not always be correctly understood.
- **Skill Extraction:** The current skill extraction is based on a static list of predefined keywords. It may miss newly coined skills or technology names not in the list.
- **Storage:** Uploaded files are stored temporarily in a local directory. There is currently no cloud storage integration or automatic cleanup.
- **Session Persistence:** Results are stored in memory (dictionary) and are lost when the backend server restarts. There is no database integration in the current version.

---

## 13. Future Enhancements

- **Database Integration:** Integrate PostgreSQL or MongoDB to persist uploaded resumes, analysis sessions, and results across server restarts.
- **User Authentication:** Add login functionality for recruiters, allowing them to manage multiple job openings and resume batches.
- **Fine-tuned Model:** Fine-tune the Sentence-BERT model on domain-specific HR data (resumes + job descriptions) to improve ranking accuracy significantly.
- **Advanced NLP Skill Extraction:** Replace the keyword-matching approach with a Named Entity Recognition (NER) model for smarter, more comprehensive skill detection.
- **Cloud Deployment:** Deploy the backend on Render and the frontend on Vercel for cloud-based access. Integrate cloud storage (AWS S3 or Azure Blob) for resume files.
- **Email Integration:** Automatically send a shortlisting email to top-ranked candidates.
- **ATS Integration:** Provide API hooks to integrate with popular Applicant Tracking Systems (Greenhouse, Workday, Lever).
- **Multi-language Support:** Extend support for resumes in non-English languages using multilingual sentence-transformer models.
- **Resume Parsing:** Add structured data extraction to pull specific fields like candidate name, education, years of experience, and contact information.

---

## 14. Conclusion

The AI-Powered Resume Screening & Ranking System successfully demonstrates the practical application of modern NLP technology to solve a real-world business problem. By combining the semantic power of Sentence-BERT with an intuitive full-stack web interface, the system offers recruiters a reliable, fast, and unbiased tool for candidate shortlisting.

The project bridges the gap between cutting-edge AI research and practical HR applications. By using a pre-trained transformer model, high accuracy is achieved without the cost and complexity of training a custom model. The clean, modular codebase ensures maintainability and extensibility for future improvements.

In conclusion, this system has the potential to significantly transform the hiring process by:
- Reducing time-to-hire
- Improving the quality of shortlisted candidates
- Bringing consistency and fairness to resume evaluation
- Empowering non-technical recruiters to leverage AI effortlessly

As AI continues to advance, systems like this represent the future of intelligent human resource management — smarter, faster, and more equitable hiring for everyone.

---

*Documentation prepared for academic project submission.*
*Project: AI-Powered Resume Screening & Ranking System*
