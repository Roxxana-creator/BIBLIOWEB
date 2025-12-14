// src/context/InventoryContext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const InventoryContext = createContext();

export function InventoryProvider({ children }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // HU002: Consulta del inventario desde el backend (GET /api/books)

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const res = await api.get("/books");
      setBooks(res.data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Error al cargar el inventario de libros");
    } finally {
      setLoading(false);
    }
  };

  const addBook = async (bookData) => {
    const res = await api.post("/books", bookData);
    setBooks((prev) => [...prev, res.data]);
  };

  const updateBook = async (id, bookData) => {
    const res = await api.put(`/books/${id}`, bookData);
    setBooks((prev) =>
      prev.map((b) => (b.id === Number(id) ? res.data : b))
    );
  };
// HU004: Eliminación de libros desde el inventario (DELETE /api/books/:id)

  const deleteBook = async (id) => {
    await api.delete(`/books/${id}`);
    setBooks((prev) => prev.filter((b) => b.id !== Number(id)));
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const value = {
    books,
    loading,
    error,
    fetchBooks,
    addBook,
    updateBook,
    deleteBook,
  };

  return (
    <InventoryContext.Provider value={value}>
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error("useInventory debe usarse dentro de un InventoryProvider");
  }
  return context;
}
