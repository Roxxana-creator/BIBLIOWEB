// src/components/BookTable.jsx

export default function BookTable({ books, onEdit, onDelete }) {
    if (!books || books.length === 0) {
      return <p>No hay libros registrados.</p>;
    }
  
    return (
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Título</th>
            <th>Autor</th>
            <th>Stock</th>
            <th>Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.stock}</td>
              <td>{b.price}</td>
              <td>
                <button onClick={() => onEdit(b)}>Editar</button>
                <button onClick={() => onDelete(b.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  