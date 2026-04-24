# Token-Based Authentication — Flask

## Aim
Implement and understand three token-based authentication mechanisms using a Python Flask backend.

---

## Setup

**Install dependencies**
```bash
pip install flask pyjwt
```

**Run the server**
```bash
python auth_server.py
# Server starts at http://localhost:5000
```

---

## Endpoints & Postman Testing

### 1. Basic Auth — `GET /auth/basic`
Credentials sent via `Authorization` header as Base64-encoded `username:password`.

**Postman:**
- Method: `GET` → `http://localhost:5000/auth/basic`
- Tab: **Authorization** → Type: **Basic Auth**
- Enter `admin` / `password123` → Postman encodes it automatically

---

### 2. Custom Header Auth — `GET /auth/custom`
Credentials sent as plain custom request headers.

**Postman:**
- Method: `GET` → `http://localhost:5000/auth/custom`
- Tab: **Headers**
  - `X-Username` : `admin`
  - `X-Password` : `password123`

---

### 3. JWT Bearer Auth — `POST /auth/jwt/login` → `GET /auth/jwt/protected`

**Step 1 — Get Token:**
- Method: `POST` → `http://localhost:5000/auth/jwt/login`
- Tab: **Body** → raw → JSON
```json
{ "username": "admin", "password": "password123" }
```
- Copy the `token` value from the response.

**Step 2 — Access Protected Route:**
- Method: `GET` → `http://localhost:5000/auth/jwt/protected`
- Tab: **Authorization** → Type: **Bearer Token**
- Paste the copied token

---

## Credentials (for testing)
| Username | Password |
|----------|----------|
| admin    | password123 |

---

## Learning Outcomes
- How Basic Auth encodes credentials in the `Authorization` header using Base64
- How custom headers can carry credentials in internal/private APIs
- How JWT works: login once → receive a signed token → use token for subsequent requests
- Why JWT is stateless — the server verifies the signature without storing session data
- Importance of HTTPS in production (all three methods expose credentials without it)
