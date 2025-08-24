import express from "express";
import { createBook, deleteBook, getAllBooks, getSingleBook, updateBook } from "../controllers/book.controller.js";

const bookRoutes = express.Router();

bookRoutes.post("/", createBook);
bookRoutes.get("/", getAllBooks);
bookRoutes.get("/:bookId", getSingleBook);
bookRoutes.put("/:bookId", updateBook);
bookRoutes.delete("/:bookId", deleteBook);

export default bookRoutes;