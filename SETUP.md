# Setup on a New Computer

## 1) Clone repository

```powershell
git clone https://github.com/nurbergenkenzhegaliyev-prog/budget-app.git
cd budget-app
```

## 2) Install dependencies

### Option A: Regular Node.js installed

```powershell
cd backend
npm install
cd ..\frontend
npm install
cd ..
```

### Option B: Portable Node.js (no admin rights)

If Node is extracted to `D:\Tools\node`:

```powershell
cd backend
& "D:\Tools\node\npm.cmd" install
cd ..\frontend
& "D:\Tools\node\npm.cmd" install
cd ..
```

## 3) Create backend environment file

```powershell
cd backend
Copy-Item .env.example .env -Force
```

Then edit `.env` and set your real MongoDB Atlas URI in `MONGODB_URI`.

## 4) Run app

### Option A: Start both with one command (from repo root)

```powershell
powershell -ExecutionPolicy Bypass -File .\start-budget.ps1
```

### Option B: Start manually in two terminals

Terminal 1 (backend):

```powershell
cd backend
npm run dev
```

Terminal 2 (frontend):

```powershell
cd frontend
npm run dev
```

Portable Node version:

Terminal 1 (backend):

```powershell
cd backend
$env:Path = "D:\Tools\node;$env:Path"
& "D:\Tools\node\npm.cmd" run dev
```

Terminal 2 (frontend):

```powershell
cd frontend
$env:Path = "D:\Tools\node;$env:Path"
& "D:\Tools\node\npm.cmd" run dev
```

## 5) Verify

- Backend health: http://localhost:5000/api/health
- Frontend: http://localhost:5173 (or 5174 if 5173 is busy)

## Notes

- `.env` is not committed to Git, create it on every machine.
- If MongoDB auth fails, verify username/password and ensure special characters in password are URL-encoded.
