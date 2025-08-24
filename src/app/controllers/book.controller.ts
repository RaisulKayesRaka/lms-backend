import { type Request, type Response, type NextFunction } from "express";
import { Book } from "../models/book.model.js";
import { z } from "zod";
import { AppError } from "../utils/AppError.js";

const createBookZodSchema = z.object({
  title: z.string({ error: "Book title is required" }),
  author: z.string({ error: "Author is required" }),
  genre: z.enum([
    "FICTION",
    "NON_FICTION",
    "SCIENCE",
    "HISTORY",
    "BIOGRAPHY",
    "FANTASY",
  ]),
  isbn: z.string({ error: "ISBN is required" }),
  description: z.string().optional(),
  copies: z
    .number({ error: "Number of copies is required" })
    .min(0, { error: "Copies must be a positive number" }),
  available: z.boolean().optional(),
});

const updateBookZodSchema = createBookZodSchema.partial();

// Create Book
export const createBook = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const bookData = createBookZodSchema.parse(req.body);
    const result = await Book.create(bookData);
    res.status(201).json({
      success: true,
      message: "Book created successfully",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};

// Get All Books
export const getAllBooks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {
      filter,
      sortBy = "createdAt",
      sort = "asc",
      limit = 10,
    } = req.query;
    const filterQuery = filter ? { genre: filter } : {};
    const result = await Book.find(filterQuery)
      .sort({ [sortBy as string]: sort === "asc" ? 1 : -1 })
      .limit(Number(limit));
    res.status(200).json({
      success: true,
      message: "Books retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};

// Get Book by ID
export const getSingleBook = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<any> => {
  try {
    const { bookId } = req.params;
    const result = await Book.findById(bookId);
    if (!result) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found" });
    }
    res.status(200).json({
      success: true,
      message: "Book retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);  
  }
};

// Update Book
export const updateBook = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
  try {
    const { bookId } = req.params;
    const updateData = updateBookZodSchema.parse(req.body);
    const result = await Book.findByIdAndUpdate(bookId, updateData, {
      new: true,
    });
    if (!result) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found" });
    }
    res.status(200).json({
      success: true,
      message: "Book updated successfully",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};

// Delete Book
export const deleteBook = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
  try {
    const { bookId } = req.params;
    const result = await Book.findByIdAndDelete(bookId);
    if (!result) {
      throw new AppError("Book not found", 404);
    }
    res.status(200).json({
      success: true,
      message: "Book deleted successfully",
      data: null,
    });
  } catch (error: any) {
    next(error);
  }
};
