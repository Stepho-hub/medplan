# MedPlan Backend

This is the backend API for MedPlan.

Quick start:

```powershell
cd MedPlan\backend
npm install
copy .env.example .env
# set MONGO_URI and Clerk keys (CLERK_PUBLISHABLE_KEY / CLERK_SECRET_KEY) if you plan to use Clerk
npm run dev
```

API root: http://localhost:4000/api
Health: http://localhost:4000/api/health
