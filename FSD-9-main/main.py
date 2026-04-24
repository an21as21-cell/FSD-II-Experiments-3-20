from flask import Flask, request, jsonify
import base64
import jwt
import datetime

app = Flask(__name__)

# --- Config ---
USERS = {"admin": "password123"}
JWT_SECRET = "my_secret_key"


# ── Helper ──────────────────────────────────────────────────────────────────

def check_credentials(username, password):
    return USERS.get(username) == password


# ── 1. Basic Auth  (Authorization: Basic <base64(user:pass)>) ───────────────

@app.route("/auth/basic", methods=["GET"])
def basic_auth():
    auth_header = request.headers.get("Authorization", "")
    if not auth_header.startswith("Basic "):
        return jsonify({"error": "Missing Basic credentials"}), 401

    try:
        decoded = base64.b64decode(auth_header[6:]).decode()
        username, password = decoded.split(":", 1)
    except Exception:
        return jsonify({"error": "Malformed Authorization header"}), 400

    if not check_credentials(username, password):
        return jsonify({"error": "Invalid credentials"}), 401

    return jsonify({"message": f"Basic Auth OK. Welcome, {username}!"})


# ── 2. Custom Header  (X-Username / X-Password) ─────────────────────────────

@app.route("/auth/custom", methods=["GET"])
def custom_header_auth():
    username = request.headers.get("X-Username", "")
    password = request.headers.get("X-Password", "")

    if not username or not password:
        return jsonify({"error": "Missing X-Username or X-Password header"}), 401

    if not check_credentials(username, password):
        return jsonify({"error": "Invalid credentials"}), 401

    return jsonify({"message": f"Custom Header Auth OK. Welcome, {username}!"})


# ── 3. JWT  ──────────────────────────────────────────────────────────────────

@app.route("/auth/jwt/login", methods=["POST"])
def jwt_login():
    """Exchange username/password for a JWT token."""
    data = request.get_json(force=True) or {}
    username = data.get("username", "")
    password = data.get("password", "")

    if not check_credentials(username, password):
        return jsonify({"error": "Invalid credentials"}), 401

    payload = {
        "sub": username,
        "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=1),
    }
    token = jwt.encode(payload, JWT_SECRET, algorithm="HS256")
    return jsonify({"token": token})


@app.route("/auth/jwt/protected", methods=["GET"])
def jwt_protected():
    """Access a protected resource using Bearer token."""
    auth_header = request.headers.get("Authorization", "")
    if not auth_header.startswith("Bearer "):
        return jsonify({"error": "Missing Bearer token"}), 401

    token = auth_header[7:]
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=["HS256"])
    except jwt.ExpiredSignatureError:
        return jsonify({"error": "Token expired"}), 401
    except jwt.InvalidTokenError:
        return jsonify({"error": "Invalid token"}), 401

    return jsonify({"message": f"JWT Auth OK. Welcome, {payload['sub']}!"})


# ── Run ──────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=10000)
