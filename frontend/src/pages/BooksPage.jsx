import { useMemo, useState } from "react";
import { useInventory } from "../context/useInventory";
import BookForm from "../components/BookForm";
import BookTable from "../components/BookTable";

export default function BooksPage() {
  const { books, loading, error, addBook, updateBook, deleteBook } = useInventory();
  const [editingBook, setEditingBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(""), 2500);
  };

  const handleCreate = async (data) => {
    await addBook(data);
    setEditingBook(null);
    showSuccess("Libro registrado correctamente.");
  };

  const handleUpdate = async (updatedData) => {
    await updateBook(editingBook.id, updatedData);
    setEditingBook(null);
    showSuccess("Libro actualizado correctamente.");
  };

  const handleEditClick = (book) => {
    setEditingBook(book);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingBook(null);
  };

  const handleDeleteClick = async (id) => {
    if (!confirm("¿Seguro que deseas eliminar este libro del catálogo?")) return;
    await deleteBook(id);
    if (editingBook?.id === id) {
      setEditingBook(null);
    }
    showSuccess("Libro eliminado correctamente.");
  };

  const filteredBooks = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();

    if (!term) return books;

    return books.filter(
      (book) =>
        book.title.toLowerCase().includes(term) ||
        book.author.toLowerCase().includes(term) ||
        book.isbn.toLowerCase().includes(term)
    );
  }, [books, searchTerm]);

  if (loading) {
    return (
      <div className="app-container">
        <p className="status-text">Cargando catálogo bibliográfico...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-container">
        <p className="status-text">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="app-header">
        <h1>BiblioWEB - Sistema de Gestión Bibliográfica</h1>
        <p>Administra el catálogo de libros de la biblioteca.</p>
      </div>

      {successMessage && <div className="success-banner">{successMessage}</div>}

      <BookForm
        key={editingBook ? editingBook.id : "new"}
        initialValues={editingBook || {}}
        onSubmit={editingBook ? handleUpdate : handleCreate}
        submitLabel={editingBook ? "Actualizar libro" : "Registrar libro"}
        isEditing={!!editingBook}
        onCancel={handleCancelEdit}
      />

      <div className="card">
        <h2>Búsqueda de libros</h2>
        <div className="form-group">
          <label htmlFor="search">Buscar por título, autor o ISBN</label>
          <input
            id="search"
            type="text"
            placeholder="Escriba para buscar..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <BookTable
        books={filteredBooks}
        onEdit={handleEditClick}
        onDelete={handleDeleteClick}
      />
    </div>
  );
}