# 🔒 ScamShield – URL Risk Detection System

ScamShield is a full-stack web application that analyzes URLs and assigns a risk score based on rule-based scam detection logic.

Built as a security-focused web application project using modern web technologies.

---

## 🚀 Features

- 🔍 URL Risk Analysis
- 📊 Dynamic Risk Score Generation
- 🧠 Rule-based Scam Detection Engine
- 📝 Scan History Tracking
- ⚡ Real-time Frontend ↔ Backend Communication

---

## 🛠 Tech Stack

### Frontend
- React (Vite)
- Axios
- CSS

### Backend
- Node.js
- Express.js
- CORS Middleware

---

## 🧠 Scam Detection Logic

The backend evaluates URLs based on:

- Presence of suspicious keywords (login, verify, bank, etc.)
- IP address usage instead of domain
- URL length analysis

Risk score is calculated dynamically (0–100).

---

## ⚙️ How To Run Locally

### 1️⃣ Clone Repository
```bash
git clone https://github.com/Archupola/scamshield.git
cd scamshield
