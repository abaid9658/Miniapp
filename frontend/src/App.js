import { useState, useEffect } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

// ─────────────────────────────────────────────
// App Component (Root)
//
// This is the brain of the frontend. It:
//   1. Stores the list of notes in state
//   2. Fetches notes from the backend on first render (useEffect)
//   3. Provides handlers for adding and deleting notes
//   4. Passes data and handlers down to child components
//
// All API calls use fetch() with async/await.
// The "proxy" in package.json forwards /api requests to port 5000.
// ─────────────────────────────────────────────

const API_URL = "/api/notes"; // The proxy in package.json handles the port

function App() {
  const [notes, setNotes] = useState([]);       // Array of note objects from MongoDB
  const [loading, setLoading] = useState(true); // Show spinner while initial fetch runs
  const [error, setError] = useState("");        // Store any fetch error message

  // ─────────────────────────────────────────────
  // FETCH ALL NOTES — runs once when App mounts
  // Calls: GET /api/notes
  // ─────────────────────────────────────────────
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const response = await fetch(API_URL);

        // If the server returned a non-2xx status, throw an error
        if (!response.ok) {
          throw new Error(`Server returned ${response.status}`);
        }

        const data = await response.json();
        setNotes(data);
      } catch (err) {
        setError("Failed to load notes. Make sure the backend is running on port 5000.");
        console.error("Fetch error:", err);
      } finally {
        // Always turn off the spinner, whether success or failure
        setLoading(false);
      }
    };

    fetchNotes();
  }, []); // Empty array = run only once on mount

  // ─────────────────────────────────────────────
  // ADD NOTE — called from NoteForm on submit
  // Calls: POST /api/notes
  // Returns: true if success, false if error
  // ─────────────────────────────────────────────
  const handleAddNote = async (noteData) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json", // Tell the server we're sending JSON
        },
        body: JSON.stringify(noteData), // Convert JS object → JSON string
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const savedNote = await response.json();

      // Prepend the new note so it appears at the top of the list
      setNotes((prevNotes) => [savedNote, ...prevNotes]);

      return true; // Signal success back to NoteForm
    } catch (err) {
      console.error("Add note error:", err);
      return false; // Signal failure so NoteForm can show an error
    }
  };

  // ─────────────────────────────────────────────
  // DELETE NOTE — called from NoteCard delete button
  // Calls: DELETE /api/notes/:id
  // ─────────────────────────────────────────────
  const handleDeleteNote = async (noteId) => {
    try {
      const response = await fetch(`${API_URL}/${noteId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      // Remove the deleted note from state (no need to re-fetch everything)
      setNotes((prevNotes) => prevNotes.filter((note) => note._id !== noteId));
    } catch (err) {
      console.error("Delete note error:", err);
      alert("Could not delete the note. Please try again.");
    }
  };

  // ─────────────────────────────────────────────
  // RENDER
  // ─────────────────────────────────────────────
  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <h1>📝 Notes App</h1>
        <p>Your personal space to capture thoughts</p>
      </header>

      {/* Add Note Form */}
      <NoteForm onAdd={handleAddNote} />

      {/* Notes List — receives loading/error/notes and delete handler */}
      <NoteList
        notes={notes}
        loading={loading}
        error={error}
        onDelete={handleDeleteNote}
      />
    </div>
  );
}

export default App;
