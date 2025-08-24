import type { ErrorRequestHandler } from "express";
import { AppError } from "./AppError.js";
import { ZodError } from "zod";

export const globalErrorHandler: ErrorRequestHandler = (
  err,
  req,
  res,
  next
) => {
  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      error: err.issues,
    });
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      error: err,
    });
  }

  return res.status(500).json({
    success: false,
    message: "Something went wrong",
    error: err,
  });
};
