import { books } from "../data/books.data.js";

let currentId = books.length + 1;

export const getBooks = async (req, res) => {
  res.json(books);
};

export const createBook = async (req, res) => {
  const { title, author, stock, isbn } = req.body;

  if (!title || !author || stock === undefined || !isbn) {
    return res.status(400).json({
      message: "Todos los campos son obligatorios",
    });
  }

  const newBook = {
    id: currentId++,
    title,
    author,
    stock: Number(stock),
    isbn,
  };

  books.push(newBook);
  res.status(201).json(newBook);
};

export const updateBook = async (req, res) => {
  const { id } = req.params;
  const index = books.findIndex((b) => b.id == id);

  if (index === -1) {
    return res.status(404).json({ message: "Libro no encontrado" });
  }

  books[index] = {
    ...books[index],
    ...req.body,
    id: books[index].id,
    stock: Number(req.body.stock),
  };

  res.json(books[index]);
};

export const deleteBook = async (req, res) => {
  const { id } = req.params;
  const index = books.findIndex((b) => b.id == id);

  if (index === -1) {
    return res.status(404).json({ message: "Libro no encontrado" });
  }

  books.splice(index, 1);
  res.json({ message: "Libro eliminado" });
};