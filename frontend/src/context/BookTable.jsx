export default function BookTable({ books, onEdit, onDelete }) {
  if (!books || books.length === 0) {
    return <p>No hay libros registrados en el catálogo bibliográfico.</p>;
  }

  return (
    <table border="1" cellPadding="8">
      <thead>
        <tr>
          <th>ID</th>
          <th>Título</th>
          <th>Autor</th>
          <th>Ejemplares disponibles</th>
          <th>ISBN</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {books.map((b) => (
          <tr key={b._id}>
            <td>{b._id}</td>
            <td>{b.title}</td>
            <td>{b.author}</td>
            <td>{b.stock}</td>
            <td>{b.isbn}</td>
            <td>
              <button onClick={() => onEdit(b)}>Editar</button>
              <button onClick={() => onDelete(b._id)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}