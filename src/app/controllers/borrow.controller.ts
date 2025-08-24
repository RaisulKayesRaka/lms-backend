import { type Request, type Response, type NextFunction } from "express";
import { Book } from "../models/book.model.js";
import { Borrow } from "../models/borrow.model.js";
import { z } from "zod";

const borrowBookZodSchema = z.object({
  book: z.string({ error: "Book ID is required" }),
  quantity: z
    .number({ error: "Quantity is required" })
    .min(1, { error: "Quantity must be at least 1" }),
  dueDate: z
    .string({ error: "Due date is required" })
    .transform((str) => new Date(str)),
});


// Borrow a Book
export const borrowBook =
  async (req: Request, res: Response, next: NextFunction): Promise<any> => {
  try {
    const {
      book: bookId,
      quantity,
      dueDate,
    } = borrowBookZodSchema.parse(req.body);

    const book = await Book.findById(bookId);

    if (!book || !book.isAvailable(quantity)) {
      return res
        .status(400)
        .json({ success: false, message: "Book not available" });
    }

    book.copies -= quantity;
    await book.save();

    const borrowRecord = await Borrow.create({
      book: bookId,
      quantity,
      dueDate,
    });

    res.status(201).json({
      success: true,
      message: "Book borrowed successfully",
      data: borrowRecord,
    });
  } catch (error: any) {
    next(error);
  }
};

// Borrowed Books Summary
export const getBorrowedBooksSummary =
  async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await Borrow.aggregate([
      { $group: { _id: "$book", totalQuantity: { $sum: "$quantity" } } },
      {
        $lookup: {
          from: "books",
          localField: "_id",
          foreignField: "_id",
          as: "bookDetails",
        },
      },
      { $unwind: "$bookDetails" },
      {
        $project: {
          _id: 0,
          book: { title: "$bookDetails.title", isbn: "$bookDetails.isbn" },
          totalQuantity: 1,
        },
      },
    ]);
    res.status(200).json({
      success: true,
      message: "Borrowed books summary retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};
