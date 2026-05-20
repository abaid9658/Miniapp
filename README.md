# Assignment 3 — Full-Stack MERN Notes App

This repository contains a fully functional MERN stack Notes Application built as part of the MERN Beginner Level Assignment 3. The application features a modular React frontend communicating with an Express/Node.js backend connected to MongoDB.

---

## 📽 Working Application Demo

Below is the screen recording showing the application functionality (adding and deleting notes) in action:

![Working Notes App Demo](./working_app_recording.webp)

---

## 🏗 Directory & Architecture Overview

The application features separate folders for the frontend and backend, structured as follows:

```
mern-notes-app/
├── backend/
│   ├── models/
│   │   └── Note.js          ← Mongoose schema & model definitions
│   ├── routes/
│   │   └── noteRoutes.js    ← API router for GET, POST, and DELETE requests
│   ├── server.js            ← Express server configuration and DB connection
│   ├── .env                 ← Environment variables (DB URI, PORT)
│   └── package.json         ← Backend npm dependencies and scripts
│
└── frontend/
    ├── src/
    │   ├── components/      ← Modular React sub-components
    │   │   ├── NoteForm.js  ← Handles adding a note (Form validation & POST)
    │   │   ├── NoteCard.js  ← Displays a single note card with Delete button
    │   │   └── NoteList.js  ← Manages loading, error, empty, and populated lists
    │   ├── App.js           ← Root React Component (Handles core state & API calls)
    │   ├── index.js         ← React entry point (Initializes root render)
    │   └── index.css        ← Application stylesheet
    └── package.json         ← Frontend dependencies and dev proxy settings
```

### Data Flow Architecture

```mermaid
graph TD
    subgraph Frontend [React Frontend - Port 3000]
        App["App.js: State & API Handlers"] --> NoteForm["NoteForm.js: Add Note Input"]
        App --> NoteList["NoteList.js: List Container"]
        NoteList --> NoteCard["NoteCard.js: Display Card & Delete Trigger"]
    end

    subgraph Backend [Express Backend - Port 5000]
        Server["server.js: Middleware & DB Listener"] --> Router["routes/noteRoutes.js: HTTP Routing"]
        Router --> Model["models/Note.js: Schema Validation"]
    end

    subgraph Database [MongoDB Local / Atlas]
        DB[("MongoDB: Notes Collection")]
    end

    %% Interactive Flows
    App -- "Proxy (CORS Allowed) /api/notes" --> Server
    Model -- "Mongoose ORM Queries" --> DB
```

---

## 📝 Code Structure Explanation

### 1. Backend (Node.js, Express & MongoDB)

*   **`backend/server.js`**: Initializes the Express app, loads environment variables via `dotenv`, enables CORS requests from `http://localhost:3000`, parses JSON request bodies, and establishes connection to MongoDB. It starts listening on port 5000 once database connection succeeds.
*   **`backend/models/Note.js`**: Defines the Mongoose schema for the `Note` collection. Every note requires a `title` and `content`. Schema timestamps (`timestamps: true`) automatically handle creation and modification dates.
*   **`backend/routes/noteRoutes.js`**: Contains API routes:
    *   `GET /api/notes`: Returns all notes from MongoDB, sorted by newest first.
    *   `POST /api/notes`: Creates and saves a new note document.
    *   `DELETE /api/notes/:id`: Finds a note by its unique hexadecimal ObjectID and removes it.

### 2. Frontend (React)

*   **API Proxy (`frontend/package.json`)**: Configured `"proxy": "http://localhost:5000"` to automatically proxy API requests starting with `/api` to the backend server.
*   **`frontend/src/App.js`**: The central brain of the frontend. It manages states (`notes`, `loading`, `error`) and makes async API calls using standard browser `fetch`:
    *   Fetches the notes list on mount (`useEffect`).
    *   `handleAddNote`: Submits new notes via HTTP `POST` and prepends the saved note to state for immediate rendering.
    *   `handleDeleteNote`: Requests note removal via HTTP `DELETE` and filters state.
*   **`frontend/src/components/NoteForm.js`**: A controlled form capturing `title` and `content` inputs. Perform basic validations and handles submission.
*   **`frontend/src/components/NoteList.js`**: Conditionally renders loading spinners, error alerts, empty states, or lists of notes.
*   **`frontend/src/components/NoteCard.js`**: Formats the date using the browser's locales API and provides a delete button with disabled attributes during active network requests.

---

## 🚀 Setup & Running Locally

### Prerequisites
*   Node.js (v16+)
*   MongoDB running locally on default port `27017`

### 1. Run the Backend
```bash
cd backend
npm install
npm run dev
```

### 2. Run the Frontend
```bash
cd frontend
npm install
npm start
```
The React development server runs on `http://localhost:3000`.
