import BookForm from "../components/BookForm";
import { useBooks } from "../context/BookContext";

export default function BookList() {
  const { books, deleteBook } = useBooks();

  return (
    <div style={{ padding: "20px" }}>
      <h1>📚 BookMaster</h1>

      <BookForm />

      {books.length === 0 ? (
        <p>No hay libros registrados aún 😅</p>
      ) : (
        <ul>
          {books.map((book) => (
            <li key={book._id || `${book.title}-${book.author}`}>
              {book.title} — {book.author}
              <button
                onClick={() => deleteBook(book._id)}
                style={{
                  marginLeft: "10px",
                  background: "red",
                  color: "white",
                  border: "none",
                  padding: "3px 8px",
                  cursor: "pointer",
                  borderRadius: "4px",
                }}
              >
                🗑
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
