# Learn the project step by step

## Step 1 — Understand the request lifecycle
Example: registration.
1. The Angular form collects full name, email, password, country, state, city.
2. `RegisterComponent` validates the form and converts selected IDs to numbers.
3. `AuthService.register()` sends JSON to `POST /api/v1/auth/register`.
4. FastAPI route receives the HTTP request.
5. `UserRegisterRequest` validates the JSON (DTO/request schema).
6. `AuthService.register()` applies business rules: duplicate email and location consistency.
7. `SQLAlchemyUserRepository` persists the user.
8. `hash_password()` stores a secure password hash, never the original password.
9. MySQL stores the row; the API returns a response DTO without the password hash.
10. Angular shows a success message and navigates to login.

## Step 2 — Learn each backend layer
- `api/v1/endpoints`: HTTP concerns; request parameters, status codes, dependencies.
- `schemas`: input/output contracts (DTOs). Pydantic validates incoming data.
- `services`: business logic and rules. Keep this independent from HTTP as the project grows.
- `interfaces`: repository contract using Python `Protocol`.
- `repositories`: database queries and persistence.
- `models`: SQLAlchemy mappings to MySQL tables.
- `core`: settings, password hashing, token creation.
- `db`: engine, session and declarative base.

Python doesn't require a Java/C#-style interface keyword. `typing.Protocol` provides a structural interface; `abc.ABC` is another option for explicit abstract base classes. Use the simplest option that solves a real need.

## Step 3 — API request examples
Register JSON:
```json
{
  "full_name": "Asha Sharma",
  "email": "asha@example.com",
  "password": "A-strong-demo-password",
  "country_id": 1,
  "state_id": 1,
  "city_id": 1
}
```

Login uses form URL encoding, not JSON:
```text
username=asha@example.com&password=A-strong-demo-password
```
The OAuth2 form field is named `username`; this application uses it as email.

## Step 4 — Test the backend in Swagger
1. Open `http://127.0.0.1:8000/docs`.
2. Expand `GET /api/v1/locations/countries`, click Try it out, Execute.
3. Use a country ID in `/states?country_id=1`.
4. Use a state ID in `/cities?state_id=1`.
5. Register a user.
6. Login. Copy `access_token`.
7. Click Authorize in Swagger and enter `Bearer YOUR_TOKEN` if requested by the UI; then call `/auth/me`.

## Step 5 — Understand the location dropdown chain
Country changes -> clear old state and city -> call states API.
State changes -> clear old city -> call cities API.
This prevents a city selected for one state from remaining selected after the parent dropdown changes.
The backend independently checks that country/state/city IDs match; frontend validation alone is not security.

## Step 6 — Production improvements
Use Alembic migrations, pytest, Angular unit tests, structured logging, rate limiting, email verification, password reset, account lockout, HTTPS and a deployment secret manager. Avoid localStorage for sensitive high-security production sessions; an HttpOnly, Secure, SameSite cookie design can reduce token exposure to JavaScript, but needs CSRF-aware implementation.
