export default function BookTable({ books, onEdit, onDelete }) {
  return (
    <div className="card">
      <h2>Catálogo bibliográfico</h2>

      {!books || books.length === 0 ? (
        <p className="empty-state">
          No hay libros registrados en el catálogo bibliográfico.
        </p>
      ) : (
        <div className="table-wrapper">
          <table className="books-table">
            <thead>
              <tr>
                <th>Identificación</th>
                <th>Título</th>
                <th>Autor</th>
                <th>Ejemplares disponibles</th>
                <th>ISBN</th>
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
                  <td>{b.isbn}</td>
                  <td>
                    <div className="actions-row">
                      <button
                        className="btn btn-secondary"
                        onClick={() => onEdit(b)}
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => onDelete(b.id)}
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}