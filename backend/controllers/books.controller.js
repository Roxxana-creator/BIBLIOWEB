// controllers/books.controller.js
const {
    getAllBooks,
    createBook,
    updateBook,
    deleteBook,
  } = require("../data/books.data");
  
  
  async function getBooks(req, res) {
    try {
      const books = getAllBooks();
      res.json(books);
    } catch (error) {
      console.error("Error al obtener libros:", error);
      res.status(500).json({ message: "Error al obtener los libros" });
    }
  }
  
  async function createBookController(req, res) {
    try {
      const { title, author, stock, price } = req.body;
  
      if (!title || !author) {
        return res.status(400).json({ message: "Título y autor son obligatorios" });
      }
  
      const newBook = createBook({
        title,
        author,
        stock: Number(stock) || 0,
        price: Number(price) || 0,
      });
  
      res.status(201).json(newBook);
    } catch (error) {
      console.error("Error al crear libro:", error);
      res.status(500).json({ message: "Error al crear el libro" });
    }
  }
  
  async function updateBookController(req, res) {
    try {
      const id = Number(req.params.id);
      const data = req.body;
  
      const updated = updateBook(id, {
        ...data,
        stock: data.stock !== undefined ? Number(data.stock) : undefined,
        price: data.price !== undefined ? Number(data.price) : undefined,
      });
  
      if (!updated) {
        return res.status(404).json({ message: "Libro no encontrado" });
      }
  
      res.json(updated);
    } catch (error) {
      console.error("Error al actualizar libro:", error);
      res.status(500).json({ message: "Error al actualizar el libro" });
    }
  }
  // HU004: Eliminación de libros del inventario (DELETE /api/books/:id)
  async function deleteBookController(req, res) {
    try {
      const id = Number(req.params.id);
      const deleted = deleteBook(id);
  
      if (!deleted) {
        return res.status(404).json({ message: "Libro no encontrado" });
      }
  
      res.json({ message: "Libro eliminado correctamente" });
    } catch (error) {
      console.error("Error al eliminar libro:", error);
      res.status(500).json({ message: "Error al eliminar el libro" });
    }
  }
  
  module.exports = {
    getBooks,
    createBookController,
    updateBookController,
    deleteBookController,
  };
  