// routes/books.routes.js
const express = require("express");
const {
  getBooks,
  createBookController,
  updateBookController,
  deleteBookController,
} = require("../controllers/books.controller");

const router = express.Router();

router.get("/", getBooks);
router.post("/", createBookController);
router.put("/:id", updateBookController);
router.delete("/:id", deleteBookController);

module.exports = router;
