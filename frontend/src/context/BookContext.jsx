import { createContext, useContext, useReducer, useEffect } from "react";
import axios from "axios";

const BookContext = createContext();
export const useBooks = () => useContext(BookContext);

const initialState = {
  books: [],
};

const bookReducer = (state, action) => {
  switch (action.type) {
    case "SET_BOOKS":
      return { ...state, books: action.payload };

    case "ADD_BOOK":
      return { ...state, books: [...state.books, action.payload] };

    case "DELETE_BOOK":
      return {
        ...state,
        books: state.books.filter((book) => book._id !== action.payload),
      };

    default:
      return state;
  }
};

export const BookProvider = ({ children }) => {
  const [state, dispatch] = useReducer(bookReducer, initialState);

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/books");
      dispatch({ type: "SET_BOOKS", payload: res.data });
    } catch (error) {
      console.warn("No se pudieron cargar libros desde el backend (modo demo).");
      dispatch({ type: "SET_BOOKS", payload: [] });
    }
  };

  const addBook = async (book) => {
    try {
      const res = await axios.post("http://localhost:4000/api/books", book);
      dispatch({ type: "ADD_BOOK", payload: res.data });
    } catch (error) {
      console.warn("No se pudo guardar en el backend (modo demo), se guarda solo en el frontend.");
      const fakeBook = { ...book, _id: Date.now().toString() };
      dispatch({ type: "ADD_BOOK", payload: fakeBook });
    }
  };

  const deleteBook = async (id) => {
    try {
      await axios.delete(`http://localhost:4000/api/books/${id}`);
      dispatch({ type: "DELETE_BOOK", payload: id });
    } catch (error) {
      console.warn("No se pudo eliminar en el backend (modo demo). Se elimina solo en el frontend.");
      dispatch({ type: "DELETE_BOOK", payload: id });
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <BookContext.Provider
      value={{
        books: state.books,
        addBook,
        deleteBook,
      }}
    >
      {children}
    </BookContext.Provider>
  );
};
