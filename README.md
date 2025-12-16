# Trading Journal & Backtester

Monorepo containing a FastAPI backend and Next.js frontend.

## Backend
Located in `backend/`.

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## Frontend
Located in `frontend/`.

```bash
cd frontend
npm install
npm run dev
```

Environment: `NEXT_PUBLIC_API_URL=http://localhost:8000` (already in `.env.local`).

Backend: http://localhost:8000  
Frontend: http://localhost:3000

