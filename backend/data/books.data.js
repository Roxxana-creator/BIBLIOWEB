// data/books.data.js
// "Base de datos" en memoria para la reingeniería

let books = [
    { id: 1, title: "El señor de los anillos", author: "J.R.R. Tolkien", stock: 5, price: 80000 },
    { id: 2, title: "Cien años de soledad", author: "Gabriel García Márquez", stock: 3, price: 60000 },
  ];
  
  function getAllBooks() {
    return books;
  }
  
  function createBook(bookData) {
    const newBook = {
      id: books.length ? books[books.length - 1].id + 1 : 1,
      ...bookData,
    };
    books.push(newBook);
    return newBook;
  }
  
  function updateBook(id, data) {
    const index = books.findIndex((b) => b.id === id);
    if (index === -1) return null;
  
    books[index] = {
      ...books[index],
      ...data,
    };
    return books[index];
  }
  
  function deleteBook(id) {
    const exists = books.some((b) => b.id === id);
    if (!exists) return false;
    books = books.filter((b) => b.id !== id);
    return true;
  }
  
  module.exports = {
    getAllBooks,
    createBook,
    updateBook,
    deleteBook,
  };
  