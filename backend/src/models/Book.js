import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    category: { type: String, trim: true },
    stock: { type: Number, required: true, min: 0 },
    isbn: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

export const Book = mongoose.model("Book", bookSchema);