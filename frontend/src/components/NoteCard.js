import { useState } from "react";

// ─────────────────────────────────────────────
// NoteCard Component
//
// Renders a single note — its title, content, and a delete button.
// The onDelete prop is a callback from App.js that sends the
// DELETE request to the backend.
// ─────────────────────────────────────────────

function NoteCard({ note, onDelete }) {
  // Track whether THIS specific card is being deleted
  // (so we can disable its button while the request is in flight)
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    await onDelete(note._id); // MongoDB's auto-generated ID
    // If deletion fails, the note stays in state and button re-enables
    setDeleting(false);
  };

  // Format the timestamp into a readable date string
  const formattedDate = new Date(note.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="note-card">
      {/* Left side: note content */}
      <div className="note-body">
        <h3 className="note-title">{note.title}</h3>
        <p className="note-content">{note.content}</p>
        <p className="note-date">🕐 {formattedDate}</p>
      </div>

      {/* Right side: delete button */}
      <button
        className="btn-delete"
        onClick={handleDelete}
        disabled={deleting}
        title="Delete note"
        aria-label={`Delete note: ${note.title}`}
      >
        {deleting ? "…" : "🗑"}
      </button>
    </div>
  );
}

export default NoteCard;
