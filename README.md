# MedPlan

MedPlan is a MERN-stack medical appointment and reminders platform adapted for Kenya (M-Pesa & IntaSend). This repo contains a starter monorepo with a backend (Express + MongoDB) and a frontend (React + Vite).

## What's included
- backend/: Express API with basic auth, user and clinic models, appointment endpoints scaffold
- frontend/: React + Vite app with minimal UI to register/login and book a test appointment
- docs/: payment setup and API docs placeholder

## Quick start (local)

1. Backend

```powershell
cd MedPlan\backend
npm install
# create .env from .env.example and set MONGO_URI and Clerk keys (if using Clerk)
npm run dev
```

2. Frontend

```powershell
cd MedPlan\frontend
npm install
npm run dev
```

## Notes
This is a starter scaffold. Implement payment provider keys, webhooks, and production deployment steps as described in docs/.
