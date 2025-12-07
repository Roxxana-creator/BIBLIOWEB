import { Routes, Route } from "react-router-dom";
import BookList from "./pages/BookList";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<BookList />} />
    </Routes>
  );
}
