# 📝 Notes App — Full-Stack MERN

A complete MERN stack application built for the MERN Beginner Level Assignment 3.

## Tech Stack

| Layer      | Technology          |
|------------|---------------------|
| MongoDB    | Database (via Atlas or local) |
| Express.js | Backend web framework |
| React      | Frontend UI library |
| Node.js    | JavaScript runtime  |

---

## Project Structure

```
mern-notes-app/
├── backend/
│   ├── models/
│   │   └── Note.js          ← Mongoose schema & model
│   ├── routes/
│   │   └── noteRoutes.js    ← GET all, POST, DELETE routes
│   ├── server.js            ← Express app entry point
│   ├── .env.example         ← Copy to .env and add your MongoDB URI
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── NoteForm.js  ← Add note form (POST)
    │   │   ├── NoteCard.js  ← Single note card (DELETE)
    │   │   └── NoteList.js  ← Full list with loading/error/empty states
    │   ├── App.js           ← Root: state + all fetch() calls
    │   ├── index.js         ← React entry point
    │   └── index.css        ← All styles
    └── package.json
```

---

## Setup & Running

### Prerequisites
- Node.js (v16+)
- MongoDB — either:
  - **Local**: MongoDB installed and running (`mongod`)
  - **Cloud**: Free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)

---

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/mern-notes-app.git
cd mern-notes-app
```

### 2. Set up the Backend
```bash
cd backend
npm install

# Create your .env file
cp .env.example .env
# Open .env and paste your MongoDB connection string
```

Your `.env` should look like:
```
MONGO_URI=mongodb://localhost:27017/notesapp
PORT=5000
```
*(or your MongoDB Atlas URI if using the cloud)*

```bash
# Start the backend (port 5000)
npm run dev
```

You should see:
```
✅ Connected to MongoDB
🚀 Server running on http://localhost:5000
```

---

### 3. Set up the Frontend
Open a **new terminal tab**:
```bash
cd frontend
npm install

# Start the React app (port 3000)
npm start
```

Your browser will open at `http://localhost:3000`.

---

## API Endpoints

| Method | Route              | Description          |
|--------|--------------------|----------------------|
| GET    | `/api/notes`       | Fetch all notes      |
| POST   | `/api/notes`       | Create a new note    |
| DELETE | `/api/notes/:id`   | Delete a note by ID  |

### Example POST request body:
```json
{
  "title": "My first note",
  "content": "This is the body of the note."
}
```

---

## Features

- **Add notes** — fill in title + content, click Add
- **View all notes** — listed newest first on page load
- **Delete notes** — trash icon on each card
- **Loading state** — spinner while fetching from API
- **Error state** — message shown if backend is unreachable
- **Empty state** — friendly message when no notes exist
