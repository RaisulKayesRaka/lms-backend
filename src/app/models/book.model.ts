import { model, Schema } from "mongoose";
import type { BookDocument } from "../interfaces/book.interface.js";

const bookSchema = new Schema<BookDocument>(
  {
    title: {
      type: String,
      required: [true, "Book title is required"],
    },
    author: {
      type: String,
      required: [true, "Author name is required"],
    },
    genre: {
      type: String,
      required: [true, "Genre is required"],
      enum: {
        values: [
          "FICTION",
          "NON_FICTION",
          "SCIENCE",
          "HISTORY",
          "BIOGRAPHY",
          "FANTASY",
        ],
        message:
          "Genre must be one of: FICTION, NON_FICTION, SCIENCE, HISTORY, BIOGRAPHY, FANTASY",
      },
    },
    isbn: {
      type: String,
      required: [true, "ISBN is required"],
      unique: true,
    },
    description: {
      type: String,
    },
    copies: {
      type: Number,
      required: [true, "Number of copies is required"],
      min: [0, "Copies must be a positive number"],
    },
    available: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

bookSchema.pre("save", function (next) {
  this.available = this.copies > 0;
  next();
});

bookSchema.pre("findOneAndUpdate", function (next) {
  const update = this.getUpdate() as Partial<BookDocument>;
  if (update.copies !== undefined) {
    update.available = update.copies > 0;
  }
  next();
});

bookSchema.method("isAvailable", function (quantity: number): boolean {
  return this.copies >= quantity;
});

export const Book = model<BookDocument>("Book", bookSchema);
