# Incident Response Agent

An AI-powered DevOps Incident Response Agent that analyzes production incidents, recalls relevant historical incidents using Hindsight, and recommends safe troubleshooting steps using Groq.

## Features

- AI-powered incident analysis
- Persistent memory using Hindsight
- Historical incident recall
- Root cause hypotheses and diagnostic recommendations
- Engineer feedback and resolution tracking
- Learns from previous incident outcomes

## Tech Stack

- Frontend: React, TypeScript, Vite
- Backend: Python, FastAPI
- AI: Groq
- Memory: Hindsight

## Project Structure

```text
incident-response-agent/
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   └── .env
└── frontend/
    └── src/
        ├── App.tsx
        └── App.css
```

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/barpatisrivallika/incident-response-agent.git
cd incident-response-agent
```

### 2. Backend setup

```bash
cd backend
pip install -r requirements.txt
```

Create a `.env` file:

```env
GROQ_API_KEY=your_groq_api_key
HINDSIGHT_API_KEY=your_hindsight_api_key
HINDSIGHT_BANK_ID=incident-response
```

Start the backend:

```bash
python -m uvicorn main:app --reload
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## How It Works

1. Engineer submits an incident and production logs.
2. Hindsight recalls relevant historical incidents.
3. Groq analyzes the current incident with historical context.
4. The agent recommends possible causes and safe diagnostic steps.
5. Engineer submits the actual root cause, resolution, and outcome.
6. Hindsight retains the incident information for future recall.

## Safety

- Root causes are hypotheses until verified.
- Logs are treated as untrusted input.
- No automatic production changes are performed.
- Engineers remain in control of remediation.

## Project Status

Hackathon MVP — under development.

## Author

Built as part of an AI Agents That Learn Using Hindsight hackathon project.