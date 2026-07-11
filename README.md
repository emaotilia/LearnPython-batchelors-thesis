# LearnPy — Interactive Python Learning Platform

**Bachelor's thesis project.** LearnPy is a full-stack web application for learning Python through interactive, auto-graded exercises. Students write code in an in-browser editor and submit it; the server runs their solution against predefined test cases and reports whether it's correct. Administrators author courses, exercises, laboratories and hints, while a statistics dashboard tracks learner progress.

The project is split into two independent applications:

| App | Stack | Role |
| --- | --- | --- |
| **`backend/`** | Node.js · Express · Prisma · PostgreSQL | REST API, authentication, and Python code execution/grading |
| **`frontend/`** | React 18 · Vite · Redux Toolkit · MUI | Single-page UI with a code editor and dashboards |

## Features

- **Interactive code workspace** — write and run Python in the browser using a CodeMirror editor with Python syntax support; submissions are executed server-side and checked against test cases.
- **Exercises, training & laboratories** — exercises carry a description, input/output specs, difficulty, category, hints and tests. They can be grouped as *training* exercises or *laboratory* exercises.
- **Courses** — administrators create and manage courses and their content.
- **Roles** — two user types, **Student** and **Administrator**, with role-based access to features.
- **Authentication & account management** — registration with email activation (pending users), JWT-based login via HTTP-only cookies, password hashing with bcrypt, plus email-confirmed change-email and change-password flows powered by Nodemailer.
- **Avatar uploads** — profile images handled with Multer and served as static files.
- **Statistics** — progress and submission analytics visualised with Recharts.

## Tech stack

**Backend**

- Node.js + **Express 4** (ES modules)
- **Prisma ORM 4** with a **PostgreSQL** database
- **JWT** (`jsonwebtoken`) auth with `cookie-parser`; **bcrypt** for password hashing
- **Nodemailer** for transactional email (activation, password/email changes)
- **Multer** for file/image uploads
- Python code execution via Node's `child_process` (`spawn('python', …)`)

**Frontend**

- **React 18** + **Vite 4**
- **Redux Toolkit** + React Redux for state
- **React Router 6** for routing
- **MUI (Material UI)** + Emotion for UI components
- **@uiw/react-codemirror** + `@codemirror/lang-python` for the code editor
- **Recharts** for charts, **react-pdf** for document viewing

## Architecture

The backend follows a layered architecture:

```
routers → controllers → services → repositories → Prisma → PostgreSQL
```

with cross-cutting `middlewares` (auth, error handling, uploads), typed `exceptions`, and `utils` (email, password, token, Python runner, etc.). The API is organised under `/api/*` (code, users, courses, exercises, statistics, training-exercises, laboratory-exercises), with `/auth/*` for authentication and `/generate/*` for data generators.

The data model (see `backend/prisma/schema.prisma`) covers Roles, Users (Students / Administrators), PendingUsers, Courses, Sections, Categories, Difficulties, Exercises, Tests, Hints, Training/Laboratory exercises, and ExerciseSubmissions.

## Project structure

```
LearnPython-batchelors-thesis/
├─ backend/
│  ├─ prisma/
│  │  ├─ schema.prisma        # data model
│  │  └─ migrations/          # database migrations
│  ├─ src/
│  │  ├─ server.js            # Express app entry point
│  │  ├─ routers/             # route definitions (api / auth / generators)
│  │  ├─ controllers/         # request handlers
│  │  ├─ services/            # business logic
│  │  ├─ repositories/        # Prisma data access
│  │  ├─ middlewares/         # auth, error, upload
│  │  ├─ exceptions/          # custom HTTP exceptions
│  │  ├─ utils/               # email, token, password, python runner, …
│  │  ├─ code/script.py       # sandbox script used to run submissions
│  │  └─ public/images/       # uploaded avatars (served at /static)
│  ├─ .env                    # environment variables (not committed)
│  └─ package.json
└─ frontend/
   ├─ src/
   │  ├─ main.jsx             # React entry point
   │  ├─ pages/               # route-level pages
   │  ├─ components/          # reusable UI (workspace, courses, dashboard, …)
   │  ├─ features/            # Redux slices (auth, code, courses, …)
   │  ├─ store/               # Redux store setup
   │  ├─ assets/              # css, images, files
   │  └─ utils/
   ├─ vite.config.js          # dev server + API proxy
   └─ package.json
```

## Prerequisites

- **Node.js** (with npm)
- **PostgreSQL** database
- **Python 3** available on the `PATH` (the backend invokes `python` to run submissions)

## Getting started

### 1. Backend

```bash
cd backend
npm install

# create backend/.env (see below), then set up the database schema:
npx prisma generate
npx prisma migrate deploy   # or: npx prisma migrate dev

# run the API
npm run dev     # development, with nodemon
# or
npm start       # production
```

Create a `backend/.env` file with:

```env
PORT=8000
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/learnpy
JWT_AUTH_TOKEN_SECRET=your-secret
JWT_ACTIVATE_TOKEN_SECRET=your-secret
JWT_CHANGE_EMAIL_TOKEN_SECRET=your-secret
JWT_CHANGE_PASSWORD_TOKEN_SECRET=your-secret
MAIL_APP=gmail
MAIL_USERNAME=your-email@example.com
MAIL_PASSWORD=your-app-password
```

> The frontend dev server proxies API calls to `http://localhost:8000`, so set `PORT=8000` to match (or update `frontend/vite.config.js` accordingly).

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Vite serves the app (default `http://localhost:5173`) and proxies `/api`, `/auth`, and `/static` to the backend.

## Available scripts

**Backend**

| Command | Description |
| --- | --- |
| `npm run dev` | Start the API with nodemon (auto-reload). |
| `npm start` | Start the API with Node. |

**Frontend**

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server. |
| `npm run build` | Production build. |
| `npm run preview` | Preview the production build. |
| `npm run lint` | Run ESLint. |

## Security notes

The backend executes user-submitted Python code with `child_process`. In a real deployment this should be sandboxed (containerised, resource-limited, network-isolated) to prevent arbitrary code execution risks. Keep `.env` secrets out of version control.

---

*Author: Emanuela Tiron*
