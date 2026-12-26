# PharmaTrace-X 💊
### AI-Powered Pharmaceutical Traceability, Risk Intelligence & Emergency Supply Network

PharmaTrace-X is a pharmaceutical supply-chain intelligence platform designed to improve medicine traceability, batch verification, inventory visibility, and emergency medicine distribution.

The project aims to evolve beyond traditional inventory management by integrating Generative AI, Machine Learning, and multi-agent orchestration to support safer and more intelligent pharmaceutical supply chains.

## 🚨 Problem Statement

Pharmaceutical supply chains face several challenges:

- Limited visibility into medicine movement.
- Difficulty verifying pharmaceutical batches.
- Risk of suspicious or unauthorized supply-chain activities.
- Unexpected medicine shortages in hospitals.
- Lack of centralized inventory visibility.
- Delays in identifying safe medicine stock during emergencies.

PharmaTrace-X aims to address these challenges through a centralized, intelligent platform.

## ✨ Key Features

### 1. Medicine Registry
- Register pharmaceutical batches.
- Maintain batch codes, manufacturer details, manufacturing dates, and expiry dates.
- Track batch status and quantity.

### 2. QR-Based Batch Verification
- Generate QR codes for medicine batches.
- Retrieve registered batch information through QR-based verification.
- Check expiry dates and batch status.

### 3. Supply Chain Tracking
- Record medicine movement between organizations and locations.
- Validate source locations.
- Prevent transfers exceeding available quantities.
- Maintain chronological movement history.

### 4. Inventory Intelligence
- Calculate medicine availability across different locations.
- Track quantities using supply-chain movement records.
- Provide location-wise inventory visibility.

### 5. Agentic AI — Planned
The proposed multi-agent architecture includes:

- Medicine Verification Agent
- Supply Chain Risk Agent
- Inventory Intelligence Agent
- Emergency Procurement Agent
- Compliance & Audit Agent

LangGraph will coordinate agents and support human approval before consequential actions.

### 6. Generative AI & RAG — Planned
A pharmaceutical AI assistant designed to answer questions using verified pharmaceutical documents and actual system records.

### 7. Machine Learning — Planned
- Isolation Forest for anomaly detection.
- XGBoost for stock-out prediction.
- SHAP for explainable predictions.

## 🏗️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Validation | Pydantic |
| API Communication | Axios |
| UI & Animation | Framer Motion, Lucide React |
| QR Generation | qrcode.react |

### Planned AI Technologies
- Google Gemini API
- LangGraph
- FAISS
- Sentence Transformers
- Scikit-learn
- XGBoost
- Google OR-Tools

## 🧠 System Architecture

The proposed architecture connects the frontend, backend, relational database, AI agents, and external knowledge sources.

```text
             Users / Organizations
                      |
                      v
              React Frontend
                      |
                      v
                FastAPI Backend
                      |
                      v
                PostgreSQL
                      |
           ---------------------
           |                   |
           v                   v
      Business Logic      AI Orchestrator
                               |
                         LangGraph
                               |
                ---------------------------
                |       |       |         |
                v       v       v         v
             Medicine  Risk  Inventory  Emergency
              Agent   Agent   Agent    Procurement
```

*Note: The multi-agent architecture is planned and is not yet implemented.*

## 📸 Application Screenshots

Screenshots of the implemented application will be added here.

| Module | Preview |
|---|---|
| Dashboard | Coming soon |
| Medicine Registry | Coming soon |
| Batch Verification | Coming soon |
| Supply Chain | Coming soon |
| Inventory | Coming soon |

## 📊 Development Status

### Implemented
- React + Vite frontend.
- FastAPI backend.
- PostgreSQL database integration.
- Medicine batch registration and retrieval.
- QR code generation.
- Batch verification checks.
- Medicine movement recording and validation.
- Movement history retrieval.
- Location-wise inventory calculation.

### Planned
- LangGraph multi-agent orchestration.
- Gemini-powered AI assistant.
- RAG-based pharmaceutical knowledge retrieval.
- ML-based anomaly detection.
- Stock-out prediction.
- SHA-256 hash-chained audit trail.
- Emergency supply optimization.
- IoT-based cold-chain monitoring.

## 🎯 Future Scope

- Real-time pharmaceutical supply-chain intelligence.
- Predictive medicine demand analysis.
- Automated risk investigation reports.
- Intelligent emergency procurement recommendations.
- Temperature monitoring through IoT sensors.
- Secure multi-organization access.

## 👩‍💻 Developer

**Anamika Gupta**

AI & Machine Learning Student | Software Development | Generative AI

GitHub: https://github.com/anamikagupta2408

---

⭐ If you find this project interesting, consider giving the repository a star!

**PharmaTrace-X — Towards a Safer and Smarter Pharmaceutical Supply Chain.**
