# DysDiTect – Multi-Modal Dyslexia Detection and Diagnosis System

---

## 📌 Overview

DysDiTect is an AI-powered multimodal system designed to detect potential dyslexia indicators using:

* ✍️ Handwriting analysis
* 🎤 Speech processing
* 👁️ Eye-tracking behavior

The system generates **human-readable reports** and supports **progress tracking and personalized interventions**.

---

## 🚀 Features

* Multimodal dyslexia screening
* AI-generated human-readable reports
* FastAPI backend with REST APIs
* React frontend interface
* Feature-based scoring system
* Fallback + AI report generation
* Modular ML pipeline (handwriting, speech, gaze)

---

## 🧠 Module Breakdown

### ✍️ Handwriting Module

Located in: `src/handwriting/`

**What it does:**

* Preprocesses handwriting images (grayscale, resize, binarization)
* Extracts:

  * Motor features (stroke smoothness)
  * Spatial features (alignment, spacing)
  * Texture features
* Generates:

  * Handcrafted features
  * CNN embeddings (ResNet-18)
* Outputs dyslexia likelihood score

---

### 👁️ Eye-Tracking Module

Located in: `src/eye_tracking/` *(or gaze module)*

**What it does:**

* Uses MediaPipe / gaze models
* Tracks:

  * Fixation duration
  * Saccades (eye jumps)
  * Reading patterns
* Detects irregular eye movement behavior
* Outputs attention & tracking difficulty score

---

### 🎤 Speech Module

Located in: `src/speech/`

**What it does:**

* Processes audio input
* Extracts:

  * Phonetic features
  * Pronunciation patterns
  * Reading fluency
* Uses embeddings (Wav2Vec2 planned)
* Outputs phonological difficulty score

---

## 🔄 System Flow

```text
User Input → Feature Extraction → Score Generation → Report Generation → Storage → UI Display
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone <repo-url>
cd DysDiTect
```

---

### 2️⃣ Create Virtual Environment

```bash
python -m venv venv310
```

Activate:

**Windows:**

```bash
venv310\Scripts\activate
```

---

### 3️⃣ Install Dependencies

```bash
pip install -r requirements.txt
```

---

### 4️⃣ Environment Variables

Create `.env` file:

```env
OPENAI_API_KEY=your_api_key_here
DATABASE_URL=postgresql://username:password@localhost:5432/dysditect
```

---

## 🐘 PostgreSQL Setup (IMPORTANT)

### 🔹 Step 1: Install PostgreSQL

Download:
👉 https://www.postgresql.org/download/

During installation:

* Username: `postgres`
* Password: **remember this**
* Port: `5432`

---

### 🔹 Step 2: Open pgAdmin

* Connect to server
* Enter your password

---

### 🔹 Step 3: Create Database

```sql
CREATE DATABASE dysditect;
```

---

### 🔹 Step 4: Create Tables (Basic Version)

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100)
);

CREATE TABLE reports (
    id SERIAL PRIMARY KEY,
    user_id INT,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    handwriting_score FLOAT,
    eye_tracking_score FLOAT,
    speech_score FLOAT,
    severity VARCHAR(20),
    report_text TEXT
);
```

---

### 🔹 Step 5: Update Backend Config

In `.env`:

```env
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/dysditect
```

---

## 📡 API Endpoints

### 🔹 Full Assessment

```
POST /full-assessment
```

Input:

```json
{
  "features": [...]
}
```

---

### 🔹 Generate Report

```
POST /generate-report
```

Recommended Input:

```json
{
  "scores": {
    "handwriting": 0.72,
    "eye_tracking": 0.64,
    "speech": 0.58
  }
}
```

Fallback Input:

```json
{
  "features": [...]
}
```

---

## 🧠 Report Generation

* Converts scores → severity levels
* Uses:

  * OpenAI API (if available)
  * Fallback rule-based generator
* Output includes:

  * Summary
  * Observations
  * Challenges
  * Recommendations

---

## 💾 Data Storage Design

Each report stores:

```json
{
  "user_id": 1,
  "scores": {...},
  "severity": "moderate",
  "report": "...",
  "date": "timestamp"
}
```

---

## 📊 User Profile & Progress Tracking (Planned)

Features:

* View past reports
* Track improvement over time
* Graphical progress visualization
* Highlight strongest & weakest areas

---

## 📄 PDF Report Generation (Planned)

* Convert report → downloadable PDF
* Include:

  * Scores
  * Summary
  * Recommendations
* Store PDF path in DB

---

## 📂 Suggested Folder Additions

```
src/
  reporting/
    report_generator.py
    pdf_generator.py

backend/
  models/
    user.py
    report.py
```

---

## 🔥 Remaining Tasks

### Backend

* [ ] Store reports in PostgreSQL
* [ ] User authentication system
* [ ] API for fetching report history
* [ ] PDF generation endpoint

### Frontend

* [ ] Profile page
* [ ] Report history UI
* [ ] Progress charts
* [ ] Download PDF button

### ML/AI

* [ ] Improve score accuracy
* [ ] Multimodal fusion model
* [ ] Personalized recommendations

---

## ⚠️ Notes

* This system is a **screening tool**, not a medical diagnosis system.
* Results should be interpreted by educators or professionals.

---

## 👨‍💻 Contributors

* Fellah Faizel
* Team Members

---

## 📄 License

For academic and research purposes only.
