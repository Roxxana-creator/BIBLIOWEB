// src/components/BookForm.jsx
import { useEffect, useState } from "react";

export default function BookForm({ initialValues, onSubmit, submitLabel }) {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    stock: 0,
    price: 0,
    ...initialValues,
  });

  useEffect(() => {
    if (initialValues) {
      setFormData((prev) => ({ ...prev, ...initialValues }));
    }
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "stock" || name === "price" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "1.5rem" }}>
      <h2>{submitLabel}</h2>

      <div>
        <label>Título: </label>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Autor: </label>
        <input
          name="author"
          value={formData.author}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Stock: </label>
        <input
          type="number"
          name="stock"
          value={formData.stock}
          onChange={handleChange}
          min="0"
        />
      </div>

      <div>
        <label>Precio: </label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          min="0"
          step="0.01"
        />
      </div>

      <button type="submit">Guardar</button>
    </form>
  );
}
