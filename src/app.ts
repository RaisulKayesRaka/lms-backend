import express, { type Application, type Request, type Response } from "express";
import cors from "cors";
import bookRoutes from "./app/routes/book.routes.js";
import borrowRoutes from "./app/routes/borrow.routes.js";
import { globalErrorHandler } from "./app/utils/handleError.js";

const app: Application = express();

app.use(express.json());
app.use(cors());

app.use("/api/books", bookRoutes);
app.use("/api/borrow", borrowRoutes);

app.use(globalErrorHandler);

app.get("/", (req: Request, res: Response) => {
  res.send("Server is running");
});

export default app;