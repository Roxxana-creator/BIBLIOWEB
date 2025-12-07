import { useState } from "react";
import { useBooks } from "../context/BookContext";

export default function BookForm() {
  const { addBook } = useBooks();
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !author) {
      alert("Por favor completa todos los campos");
      return;
    }

    addBook({ title, author });
    alert("📚 Libro agregado en modo demo");

    setTitle("");
    setAuthor("");
  };

  return (
    <form style={{ marginBottom: "20px" }} onSubmit={handleSubmit}>
      <input
        style={{ padding: "8px", marginRight: "8px" }}
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        style={{ padding: "8px", marginRight: "8px" }}
        type="text"
        placeholder="Autor"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <button
        type="submit"
        style={{
          padding: "8px 12px",
          background: "#1f6feb",
          border: "none",
          color: "white",
          cursor: "pointer",
          borderRadius: "4px",
        }}
      >
        ➕ Añadir
      </button>
    </form>
  );
}
