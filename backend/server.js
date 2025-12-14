// server.js
const express = require("express");
const cors = require("cors");
const booksRouter = require("./routes/books.routes");

const app = express();

app.use(cors());
app.use(express.json());

// Ruta principal para libros
app.use("/api/books", booksRouter);

// Puerto del servidor
const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});
