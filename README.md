# Community Compass

Community Compass is a dementia-friendly web application developed by a six-person student team for a university Web Engineering course. It helps people living with dementia, carers and volunteers discover suitable local activities in Linz, Austria, and helps organisers maintain activity listings.

**Current status:** The Django backend and its `accounts` and `activities` apps have been initialized. MySQL runs in Docker. The custom user model, database migrations, API endpoints and React frontend are not yet ready.

## Technology stack

- Backend: Python 3.12, Django 5.2 LTS, Django REST Framework
- Database: MySQL 8.4 LTS, Docker Compose
- Frontend (planned): React, Vite, JavaScript and CSS
- Authentication (planned): Django sessions

## Repository structure

```text
community-compass/
├── backend/
│   ├── config/              # Django settings and main URL configuration
│   ├── accounts/            # Users, authentication and roles
│   ├── activities/          # Activities, search and saved lists
│   ├── manage.py            # Django management commands
│   └── requirements.txt     # Python dependencies
├── frontend/                # React frontend (not initialized yet)
├── docs/                    # Additional project documentation
├── docker-compose.yml
├── .env.example
├── .gitignore
├── .gitattributes
├── .editorconfig
└── README.md
```

| Root file | Purpose |
| --- | --- |
| `docker-compose.yml` | Defines the local MySQL container, port and persistent database volume. |
| `.env.example` | Shared template for environment variables, without real secrets. |
| `.env` | Private local configuration, created by each developer and ignored by Git. |
| `.gitignore` | Excludes secrets, virtual environments, caches and generated files from Git. |
| `.gitattributes` | Keeps line endings consistent across operating systems. |
| `.editorconfig` | Defines shared editor formatting conventions. |
| `README.md` | Project overview and setup instructions. |

Empty folders such as `frontend/` and `docs/` may not appear in a fresh clone until they contain tracked files.

## First-time setup

Follow these steps once the foundation branch has been merged into `main`. Everyone uses the same source code and dependency versions, but has their own local database, passwords and secret key. Do not initialize Django or create the apps again.

### 1. Install prerequisites

- [Git](https://git-scm.com/downloads)
- [Python 3.12.x](https://www.python.org/downloads/)
- A Docker-compatible engine with Docker Compose V2 (e.g. [Rancher Desktop](https://rancherdesktop.io/) with Moby, or [Docker Engine](https://docs.docker.com/engine/install/) on Linux). Docker Desktop may also be used if permitted by the course's open-source requirements.
- [Node.js 22.x](https://nodejs.org/en/download), version 22.12 or newer, for the later frontend setup (not required yet).

Start the Docker engine. Check the tools with `git --version`, `python --version` (or `python3 --version` / `py --version`) and `docker compose version`.

### 2. Clone the repository

```sh
git clone YOUR_GITHUB_REPOSITORY_URL
cd YOUR_REPOSITORY_FOLDER
```

Replace both placeholders with the actual values. If already cloned, update your clean local `main` branch instead:

```sh
git switch main
git pull --ff-only origin main
```

### 3. Configure your local environment

From the repository root, copy `.env.example` to `.env` (do not overwrite an existing local `.env`).

**Windows (PowerShell):**

```powershell
Copy-Item .env.example .env
```

**macOS/Linux (or Git Bash):**

```sh
cp .env.example .env
```

Generate two different database passwords by running this command twice:

```sh
python -c "import secrets; print(secrets.token_hex(16))"
```

Generate a Django secret key:

```sh
python -c "import secrets; print(secrets.token_hex(32))"
```

Use `python3` instead of `python` if necessary (or `py -3.12` on Windows if available). Enter the generated values in your `.env` for `MYSQL_PASSWORD`, `MYSQL_ROOT_PASSWORD` and `DJANGO_SECRET_KEY` respectively.

Keep `DJANGO_DEBUG=True` for local development and the template defaults for the database name, user and host. The default local database port is `3306`.

Never commit `.env` or share your credentials. Run `git check-ignore .env`; the output should be `.env`.

### 4. Start MySQL

From the repository root:

```sh
docker compose up -d
docker compose ps
```

Wait until the `db` service is `healthy` before continuing. Optionally verify the connection:

```sh
docker compose exec db mysql -u compass_user -p community_compass
```

Enter your `MYSQL_PASSWORD` when prompted. Inside MySQL, run `SHOW TABLES;` and then `exit;`. An empty database is expected at this stage.

### 5. Set up the backend

```sh
cd backend
```

**Windows (PowerShell):**

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

Use `python3` if `python` is unavailable, or `py -3.12` if the Python launcher is installed. Make sure the interpreter is Python 3.12.

**macOS/Linux:**

```sh
python3.12 -m venv .venv
source .venv/bin/activate
```

With the virtual environment activated, install the project's existing dependencies:

```sh
python -m pip install -r requirements.txt
```

Verify Django and its connection to MySQL:

```sh
python manage.py check
python manage.py shell -c "from django.db import connection; connection.ensure_connection(); print('Database connected successfully!')"
```

**Stop here for now.** Do not run `makemigrations`, `migrate` or `createsuperuser` until the custom user model is configured. The backend scaffold exists, but the complete application is not ready to run yet.

## Daily development

Start the Docker engine and run `docker compose up -d` from the repository root. Open `backend/` and activate your existing virtual environment whenever you start a new terminal. Reinstall dependencies from `requirements.txt` if it changes.

Once the initial migrations are ready, this guide will be updated with migration, seed data, Django server and frontend startup commands.

## Team workflow

Create a feature branch from an up-to-date `main` before starting work (with a clean working tree):

```sh
git switch main
git pull --ff-only origin main
git switch -c feature/short-task-name
```

After making and testing changes:

```sh
git status
git add PATH_TO_CHANGED_FILE
git diff --cached
git commit -m "Describe your change"
git push -u origin feature/short-task-name
```

Replace the example branch name, file path and commit message. Open a pull request on GitHub and have a teammate review it before merging. Coordinate changes to shared settings, dependencies and models. Commit migration files once introduced, but never commit `.env`, `.venv/`, `node_modules/` or local database data.

## Troubleshooting

| Problem | Solution |
| --- | --- |
| Docker is not running | Start your Docker engine and retry `docker compose up -d` from the repository root. |
| Port `3306` is already in use | Change `DB_PORT` in your private `.env` to a free port, e.g. `3307`. Run `docker compose down` and `docker compose up -d`. No shared configuration changes are needed. |
| MySQL is not healthy | Run `docker compose logs db` and check for errors. |
| `python` or `py` is not recognized | Try `python3 --version` or another installed Python 3.12 command. Check that Python is installed and available on your PATH. |
| PowerShell blocks virtual environment activation | Use the environment's interpreter directly (e.g. `.\.venv\Scripts\python.exe -m pip install -r requirements.txt`, then use that same interpreter for Django commands). |
| `mysqlclient` fails to install | Verify Python 3.12 and check the package's [installation instructions](https://github.com/PyMySQL/mysqlclient#install), particularly for macOS/Linux system dependencies. |
| Django cannot connect to MySQL | Check that the container is healthy, `.env` is in the repository root, and the database credentials and port match your local setup. |

**Database warning:** `docker compose down` preserves the database volume. `docker compose down -v` deletes it and all its data. Also, editing MySQL passwords in `.env` does not automatically change passwords in an existing database.
