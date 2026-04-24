# Experiment 20 - CI/CD Pipeline for Application Deployment

## Aim
To implement a CD (Continuous Deployment) pipeline that automates Docker image creation and deployment of the Flask testing backend from Experiment 16 using GitHub Actions.

---

## Tech Stack

| Tool            | Purpose                        |
|-----------------|-------------------------------|
| Flask (Python)  | Backend API (from Exp 16)     |
| pytest          | Unit testing                  |
| Docker          | Containerisation              |
| GitHub Actions  | CD pipeline automation        |

---

## Project Structure

```
exp20/
├── .github/
│   └── workflows/
│       └── cd.yml          # GitHub Actions CD pipeline
├── backend/
│   ├── app.py              # Flask app (from Exp 16)
│   ├── test_app.py         # pytest tests
│   ├── requirements.txt    # Python dependencies
│   └── Dockerfile          # Docker image config
├── screenshots/            # Required screenshots
└── README.md
```

---

## Steps Performed

### 1. Docker Setup

**Build the Docker image:**
```bash
cd backend
docker build -t fsd-backend:latest .
```

**Run the container:**
```bash
docker run -d -p 5000:5000 --name fsd-backend fsd-backend:latest
```

**Verify it's running:**
```bash
docker ps
curl http://localhost:5000/api/health
```

**Stop the container:**
```bash
docker stop fsd-backend
```

### 2. GitHub Actions CD Pipeline

The pipeline (`.github/workflows/cd.yml`) triggers on every push to `main` and:

1. **Test Job** — Installs dependencies and runs `pytest -v`
2. **Build & Push Job** — (Only if tests pass) Builds the Docker image and pushes it to Docker Hub
3. **Verify** — Runs the container and hits the health endpoint to confirm deployment works

### 3. GitHub Secrets Required

Go to your repo → Settings → Secrets and variables → Actions → New repository secret:

| Secret Name       | Value                    |
|-------------------|--------------------------|
| DOCKER_USERNAME   | Your Docker Hub username |
| DOCKER_PASSWORD   | Your Docker Hub password |

---

## Learning Outcomes

- Understood the difference between CI (Continuous Integration) and CD (Continuous Deployment) pipelines.
- Learned how to write a `Dockerfile` to containerize a Flask application, including setting the working directory, copying files, installing dependencies, and exposing ports.
- Gained hands-on experience building and running Docker containers using the CLI (`docker build`, `docker run`, `docker ps`).
- Learned to configure a GitHub Actions workflow using YAML to automate multi-step pipelines triggered on push events.
- Understood how to chain jobs in GitHub Actions using `needs` so the build only proceeds when tests pass.
- Practiced using GitHub Secrets to securely store Docker Hub credentials without hardcoding them.
- Appreciated how CD pipelines reduce manual deployment effort and enforce quality gates through automated testing before release.
