
import { useState } from "react";
import { useInventory } from "../context/InventoryContext";
import BookForm from "../components/BookForm";
import BookTable from "../components/BookTable";

export default function BooksPage() {
  const { books, loading, error, addBook, updateBook, deleteBook } = useInventory();
  const [editingBook, setEditingBook] = useState(null);

  const handleCreate = async (data) => {
    await addBook(data);
    setEditingBook(null);
  };

  const handleUpdate = async (updatedData) => {
    await updateBook(editingBook.id, updatedData);
    setEditingBook(null);
  };

  const handleEditClick = (book) => {
    setEditingBook(book);
  };

  const handleDeleteClick = async (id) => {
    if (!confirm("¿Seguro que deseas eliminar este libro?")) return;
    await deleteBook(id);
  };

  if (loading) return <p>Cargando libros...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Sistema de Inventario de Libros (Reingenierizado)</h1>

      <BookForm
        initialValues={editingBook || {}}
        onSubmit={editingBook ? handleUpdate : handleCreate}
        submitLabel={editingBook ? "Actualizar libro" : "Agregar libro"}
      />

      <BookTable
        books={books}
        onEdit={handleEditClick}
        onDelete={handleDeleteClick}
      />
    </div>
  );
}
