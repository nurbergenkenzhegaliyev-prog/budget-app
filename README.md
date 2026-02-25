# Budget App (MERN)

Personal budgeting app with:
- Left sidebar navigation
- Main Stats page
- Expenses page (add + list)
- Incomes page (add + list)
- Monthly and yearly charts

## Project structure

- `backend/` - Node.js + Express + MongoDB API
- `frontend/` - React app (Vite)

## Environment (`budget-env`)

In `backend`, copy `.env.example` to `.env` and keep:

```env
APP_ENV=budget-env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/budget-app
```

## Run locally (portable Node)

If Node is not installed system-wide, use the portable Node folder, for example `D:\Tools\node`.

### 1) Install dependencies once

Backend:

```powershell
cd backend
& "D:\Tools\node\npm.cmd" install
```

Frontend:

```powershell
cd frontend
& "D:\Tools\node\npm.cmd" install
```

### 2) Start both apps with one command

From project root:

```powershell
powershell -ExecutionPolicy Bypass -File .\start-budget.ps1
```

This opens two terminals and runs backend + frontend.

Backend runs on `http://localhost:5000`.
Frontend runs on `http://localhost:5173` (or `http://localhost:5174` if 5173 is busy).

## API endpoints

- `GET /api/health`
- `GET /api/stats`
- `GET /api/expenses`
- `POST /api/expenses`
- `GET /api/incomes`
- `POST /api/incomes`

## Main pages

- `Main Stats`:
  - overall income
  - overall expense
  - average monthly income
  - average monthly expense
  - yearly and monthly charts
- `Expenses`:
  - form to add expense
  - table with all expenses
- `Incomes`:
  - form to add income
  - table with all incomes
