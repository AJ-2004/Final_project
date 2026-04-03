# DysDiTect: Multimodal AI System for Early Dyslexia Detection

**DysDiTect** is an advanced, AI-powered screening and diagnostic tool designed to identify potential indicators of dyslexia in children through a multimodal approach. By analyzing handwriting, eye-tracking patterns, and speech fluency, the system provides a comprehensive assessment to assist educators and healthcare professionals in early intervention.


---

## 📌 Project Overview
Dyslexia is often difficult to diagnose early. DysDiTect bridges this gap by integrating three core biometric data streams:
* **✍️ Handwriting Analysis:** Evaluates motor features (stroke smoothness), spatial features (alignment, spacing), and texture features.
* **👁️ Eye-Tracking Behavior:** Monitors fixation duration, saccades (eye jumps), and irregular reading patterns.
* **🎤 Speech Processing:** Analyzes phonetic features, pronunciation patterns, and reading fluency.

The system produces **human-readable reports** featuring severity levels, specific observations, and personalized recommendations.

---

## 🚀 Key Features
* **Multimodal Screening:** Combines scores from different modules for a more accurate risk profile.
* **AI-Generated Reports:** Uses OpenAI API (with a rule-based fallback) to generate detailed clinical observations.
* **Modern Web Interface:** A React-based frontend for seamless user interaction and data visualization.
* **FastAPI Backend:** High-performance RESTful APIs to handle heavy ML processing and database management.
* **Secure Authentication:** User registration and login system with JWT-protected routes.

---

## 🏗️ System Architecture

### 🧠 Backend (FastAPI)
The backend manages the ML pipeline and data storage:
* **Core Engine:** Located in `modelbackend/`, it features a modular design for handwriting, eye-tracking, and speech modules.
* **ML Pipeline:** The `full_pipeline.py` script coordinates data flow from raw uploads to final probability scores.
* **Database:** PostgreSQL integration for storing user profiles and historical assessment reports.

### 💻 Frontend (React + Vite)
The user interface is built for speed and responsiveness:
* **Framework:** React 19 with Vite for fast Hot Module Replacement (HMR).
* **UI Components:** Material UI (MUI) for a professional look and Framer Motion for smooth transitions.
* **State Management:** Context API for handling user authentication and global states.

---

## 🛠️ Installation & Setup

### Prerequisites
* Python 3.10+
* Node.js (v18+)
* PostgreSQL

### 1. Backend Setup
```bash
cd modelbackend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```
**Environment Configuration:**
Create a `.env` file in `modelbackend/`:
```env
OPENAI_API_KEY=your_api_key
DATABASE_URL=postgresql://postgres:password@localhost:5432/dysditect
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

## 📡 API Documentation

### **Full Assessment**
**Endpoint:** `POST /full-assessment`
* **Input:** Multi-part form data containing a handwriting image and eye-tracking CSV/video.
* **Output:** Dyslexia probability, risk level (Low/Moderate/High), and behavioral findings.

### **Generate AI Report**
**Endpoint:** `POST /generate-report`
* **Input:** JSON object containing scores for handwriting, eye tracking, and speech.
* **Output:** A structured clinical report with recommendations.

---

## 🔄 Data Processing Flow
1.  **User Input:** Child completes handwriting, reading (speech), and visual (eye-tracking) tasks.
2.  **Feature Extraction:** Raw data is converted into numerical features (e.g., WPM, fixation count, stroke variance).
3.  **Score Generation:** Specialized ML models (ResNet-18 for handwriting, custom scalers for eye tracking) generate modality-specific scores.
4.  **Fusion & Assessment:** Scores are merged and passed to a final classifier to determine the overall risk level.


---

## ⚠️ Disclaimer
This system is a **screening tool**, not a definitive medical diagnosis. Results should be interpreted by qualified educators or healthcare professionals.

---

## 👨‍💻 Contributors
* **Aparna R,Arjun Gopal V,Arya K,Fellah Faizel and Gopika prabhakaran

## 📄 License
For academic and research purposes only.
