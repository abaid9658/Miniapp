import NoteCard from "./NoteCard";

// ─────────────────────────────────────────────
// NoteList Component
//
// Receives the array of notes and the onDelete callback from App.
// Decides what to render based on the current state:
//   - Loading spinner while fetching
//   - Error message if fetch failed
//   - Empty state if there are no notes yet
//   - The actual list of NoteCards
// ─────────────────────────────────────────────

function NoteList({ notes, loading, error, onDelete }) {
  // ── Loading state ──────────────────────────
  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Fetching your notes...</p>
      </div>
    );
  }

  // ── Error state ────────────────────────────
  if (error) {
    return (
      <div className="error-message">
        ⚠️ {error}
      </div>
    );
  }

  // ── Empty state ────────────────────────────
  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📝</div>
        <p>No notes yet. Add your first one above!</p>
      </div>
    );
  }

  // ── Notes list ─────────────────────────────
  return (
    <div className="notes-section">
      <h2>
        Your Notes
        <span className="note-count">{notes.length}</span>
      </h2>

      <div className="notes-list">
        {notes.map((note) => (
          // Each NoteCard gets its data and the shared delete handler
          <NoteCard key={note._id} note={note} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
}

export default NoteList;
