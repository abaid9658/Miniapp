import { useState } from "react";

// ─────────────────────────────────────────────
// NoteForm Component
//
// Renders a form with two fields: title and content.
// When submitted, it calls the onAdd callback (passed from App)
// which makes the POST request to the backend.
// ─────────────────────────────────────────────

function NoteForm({ onAdd }) {
  // Controlled form state — we track both fields
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    // Prevent the browser from refreshing on form submit
    e.preventDefault();

    // Frontend validation before hitting the API
    if (!title.trim() || !content.trim()) {
      setError("Please fill in both title and content.");
      return;
    }

    setLoading(true);
    setError("");

    // Call the callback in App.js which does the actual fetch()
    const success = await onAdd({ title: title.trim(), content: content.trim() });

    if (success) {
      // Clear the form only if the note was saved successfully
      setTitle("");
      setContent("");
    } else {
      setError("Could not save note. Is the backend running?");
    }

    setLoading(false);
  };

  return (
    <div className="add-note-form">
      <h2>Add a New Note</h2>

      {/* Show inline error inside the form */}
      {error && <div className="error-message">⚠️ {error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            placeholder="Give your note a title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            rows={4}
            placeholder="Write your note here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            disabled={loading}
          />
        </div>

        <button type="submit" className="btn-add" disabled={loading}>
          {loading ? "Saving..." : "＋ Add Note"}
        </button>
      </form>
    </div>
  );
}

export default NoteForm;
