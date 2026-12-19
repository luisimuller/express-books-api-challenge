const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let books = [
  { id: 1, title: "1984", author: "George Orwell" },
  { id: 2, title: "El Principito", author: "Antoine de Saint-Exupéry" },
];

let nextId = 3;

// TODO: Consigna 4 - Middleware global
app.use((req, res, next) => {
  const fecha = new Date().toLocaleString();
  console.log(`${req.method} ${req.url} - ${fecha}`);
  next();
});

// TODO: Consigna 1 - GET /books
app.get("/books", (req, res) => {
  res.status(200).json(books);
});

// TODO: Consigna 2 - GET /books/:id
app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "id must be positive number" });
  }
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  res.status(200).json(book);
});
// TODO: Consigna 3 - POST /books
app.post("/books", (req, res) => {
  const { title, author } = req.body || {};
  const tituloValido = typeof title === "string" && title.trim() !== "";
  const autorValido = typeof author === "string" && author.trim() !== "";
  if (!tituloValido || !autorValido) {
    return res.status(400).json({ error: "title and author must be non-empty strings" });
  }
  const newBook = { id: nextId, title, author };
  nextId += 1;
  books.push(newBook);
  res.status(201).json(newBook);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
