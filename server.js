const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

// Serve static files from "public" folder
app.use(express.static("public"));

// In-memory data
let todos = [
  { id: 1, text: "Learn API basics" },
  { id: 2, text: "Build mini project" },
];

// GET /api/todos - get all todos
app.get("/api/todos", (req, res) => {
  res.json(todos);
});

// POST /api/todos - add new todo
app.post("/api/todos", (req, res) => {
  const { text } = req.body;
  if (!text || text.trim() === "") {
    return res.status(400).json({ message: "Text is required" });
  }

  const newTodo = {
    id: Date.now(),
    text: text.trim(),
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// DELETE /api/todos/:id - delete a todo
app.delete("/api/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  todos = todos.filter((todo) => todo.id !== id);
  res.json({ message: "Todo deleted" });
});

app.listen(PORT, () => {
  console.log(`Server running at ${PORT}`);
});
