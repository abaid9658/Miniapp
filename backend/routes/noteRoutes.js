const express = require("express");
const router = express.Router();
const Note = require("../models/Note");

// ─────────────────────────────────────────────
// ROUTE 1: GET /api/notes
// Fetch ALL notes from the database
// ─────────────────────────────────────────────
router.get("/", async (req, res) => {
  try {
    // Find all notes, sorted newest first
    const notes = await Note.find().sort({ createdAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    // If DB fails, send a 500 Internal Server Error
    res.status(500).json({ message: "Server error: could not fetch notes" });
  }
});

// ─────────────────────────────────────────────
// ROUTE 2: POST /api/notes
// Create a NEW note and save it to the database
// ─────────────────────────────────────────────
router.post("/", async (req, res) => {
  const { title, content } = req.body;

  // Basic validation – make sure both fields are provided
  if (!title || !content) {
    return res
      .status(400)
      .json({ message: "Both title and content are required" });
  }

  try {
    // Create a new Mongoose document and save it
    const newNote = new Note({ title, content });
    const savedNote = await newNote.save();

    // Return the saved note (it now has an _id and timestamps)
    res.status(201).json(savedNote);
  } catch (error) {
    res.status(500).json({ message: "Server error: could not create note" });
  }
});

// ─────────────────────────────────────────────
// ROUTE 3: DELETE /api/notes/:id
// Delete a single note by its MongoDB _id
// ─────────────────────────────────────────────
router.delete("/:id", async (req, res) => {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);

    // If no note was found with that id, return 404
    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(200).json({ message: "Note deleted successfully" });
  } catch (error) {
    // An invalid id format also lands here
    res.status(500).json({ message: "Server error: could not delete note" });
  }
});

module.exports = router;
