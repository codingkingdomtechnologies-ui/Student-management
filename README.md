# Angular + FastAPI + MySQL Company-Style User System

This is a learning starter project with:
- Angular frontend
- FastAPI backend
- MySQL database
- SQLAlchemy ORM
- Pydantic request/response schemas (DTO-style)
- Service and repository layers
- Repository interface using Python `Protocol`
- JWT login and protected `/auth/me`
- User registration
- Country/state/city APIs

## Prerequisites
Install:
1. Python 3.11 or 3.12
2. Node.js LTS (includes npm)
3. Angular CLI: `npm install -g @angular/cli`
4. MySQL Server 8.x and MySQL Workbench (optional but useful)
5. VS Code

Check:
```powershell
python --version
node --version
npm --version
ng version
mysql --version
```

## 1. Create the MySQL database
Open MySQL Workbench, connect to your local server, then run `database/schema.sql`.
The backend uses the database `coding_kingdom_auth`.

## 2. Start the backend (Windows PowerShell)
Open a terminal in the `backend` folder:
```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
Copy-Item .env.example .env
```
Edit `backend/.env` and set your own MySQL username/password and a long random `JWT_SECRET_KEY`.
Example URL format:
`mysql+pymysql://root:YOUR_PASSWORD@127.0.0.1:3306/coding_kingdom_auth`
If your MySQL password contains URL-special characters, URL-encode them or use a simpler local development password.

Run:
```powershell
uvicorn app.main:app --reload
```
Open:
- API docs: http://127.0.0.1:8000/docs
- Health: http://127.0.0.1:8000/health

## 3. Start the Angular frontend
Open a second terminal in `frontend`:
```powershell
npm install
ng serve
```
Open http://localhost:4200.

## 4. Try it
1. Open Register and create an account.
2. Select a country, then state, then city.
3. Log in with that account.
4. You should reach the protected home page.
5. Use `/docs` to try the APIs directly.

## API endpoints
- `GET /health`
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login` (OAuth2 form fields: `username` is email, `password` is password)
- `GET /api/v1/auth/me` (Bearer token required)
- `GET /api/v1/locations/countries`
- `GET /api/v1/locations/states?country_id=...`
- `GET /api/v1/locations/cities?state_id=...`

## Architecture
- `api/`: HTTP routes, status codes, request/response wiring
- `schemas/`: Pydantic DTOs
- `services/`: business rules
- `repositories/`: persistence implementations
- `interfaces/`: repository contracts using `Protocol`
- `models/`: SQLAlchemy database models
- `core/`: settings, password hashing, JWT
- `db/`: engine and session setup

## Important production notes
This is a learning baseline, not a complete production security review. Before deploying:
- use HTTPS and secure token storage strategy (consider HttpOnly secure cookies)
- add rate limiting, email verification, password reset, audit logging and monitoring
- use Alembic migrations instead of `create_all`
- add automated tests and CI
- configure secrets outside source control
- restrict CORS to your exact deployed frontend origin
- review refresh-token strategy and account lockout policy
- use a least-privilege MySQL database user instead of root
