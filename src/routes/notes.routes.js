const express = require("express");
const { isNonEmptyString } = require("../utils/validate");

const router = express.Router();

// In-memory store (fast + truthful MVP)
let notes = [
  {
    id: "n1",
    title: "Welcome",
    content: "This is a simple Notes API (in-memory storage).",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

function makeId(prefix = "n") {
  return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

// GET all notes
router.get("/", (req, res) => {
  res.json({ data: notes });
});

// GET one note by id
router.get("/:id", (req, res) => {
  const note = notes.find((n) => n.id === req.params.id);
  if (!note) return res.status(404).json({ error: "Note not found" });
  res.json({ data: note });
});

// CREATE note
router.post("/", (req, res) => {
  const { title, content } = req.body;

  if (!isNonEmptyString(title) || !isNonEmptyString(content)) {
    return res.status(400).json({ error: "title and content are required strings" });
  }

  const now = new Date().toISOString();
  const note = {
    id: makeId("n"),
    title: title.trim(),
    content: content.trim(),
    createdAt: now,
    updatedAt: now
  };

  notes = [note, ...notes];
  res.status(201).json({ data: note });
});

// UPDATE note
router.put("/:id", (req, res) => {
  const { title, content } = req.body;

  if ((title !== undefined && !isNonEmptyString(title)) || (content !== undefined && !isNonEmptyString(content))) {
    return res.status(400).json({ error: "title/content must be non-empty strings if provided" });
  }

  const idx = notes.findIndex((n) => n.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Note not found" });

  const updated = {
    ...notes[idx],
    title: title !== undefined ? title.trim() : notes[idx].title,
    content: content !== undefined ? content.trim() : notes[idx].content,
    updatedAt: new Date().toISOString()
  };

  notes[idx] = updated;
  res.json({ data: updated });
});

// DELETE note
router.delete("/:id", (req, res) => {
  const exists = notes.some((n) => n.id === req.params.id);
  if (!exists) return res.status(404).json({ error: "Note not found" });

  notes = notes.filter((n) => n.id !== req.params.id);
  res.status(204).send();
});

module.exports = router;