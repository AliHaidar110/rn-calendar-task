const express = require("express");
const cors = require("cors");
const crypto = require("crypto");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// ── Simulated network conditions ─────────────────────────────────────────────
const FAILURE_RATE = 0.1; // 10% chance of failure
const MIN_DELAY = 320;    // ms
const MAX_DELAY = 1500;   // ms

function randomDelay() {
  return Math.floor(Math.random() * (MAX_DELAY - MIN_DELAY + 1)) + MIN_DELAY;
}

function shouldFail() {
  return Math.random() < FAILURE_RATE;
}

// Middleware: random delay + random failure on every request
app.use((req, res, next) => {
  const delay = randomDelay();
  setTimeout(() => {
    if (shouldFail()) {
      console.log(`⚠ Simulated failure → ${req.method} ${req.url} (after ${delay}ms)`);
      return res.status(500).json({ error: "Internal server error (simulated)" });
    }
    console.log(`✓ ${req.method} ${req.url} (${delay}ms delay)`);
    next();
  }, delay);
});

// ── In-memory store ──────────────────────────────────────────────────────────
let tasks = [
  {
    id: crypto.randomUUID(),
    title: "Team Standup",
    description: "Daily sync with the engineering team",
    date: "2026-02-10",
  },
  {
    id: crypto.randomUUID(),
    title: "Design Review",
    description: "Review new calendar component mockups",
    date: "2026-02-14",
  },
  {
    id: crypto.randomUUID(),
    title: "Sprint Planning",
    description: "Plan tasks for the next two-week sprint",
    date: "2026-03-17",
  },
];

// ── Routes ───────────────────────────────────────────────────────────────────

// GET /tasks — return all tasks
app.get("/tasks", (_req, res) => {
  res.json(tasks);
});

// GET /tasks/:id — return a single task
app.get("/tasks/:id", (req, res) => {
  const task = tasks.find((t) => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

// POST /tasks — create a new task
app.post("/tasks", (req, res) => {
  const { title, description, date } = req.body;

  if (!title || !date) {
    return res.status(400).json({ error: "title and date are required" });
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return res.status(400).json({ error: "date must be in YYYY-MM-DD format example: 2026-02-10" });
  }

  const task = {
    id: crypto.randomUUID(),
    title,
    description: description || "",
    date,
  };

  tasks.push(task);
  res.status(201).json(task);
});

// ── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✓ Backend running → http://localhost:${PORT}`);
  console.log(`  GET  /tasks`);
  console.log(`  GET  /tasks/:id`);
  console.log(`  POST /tasks`);
});
