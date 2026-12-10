import express, { type Request, type Response } from "express";
import { errorHandler } from "./middleware/errorHandler";
import { taskRouter } from "./routes/task.routes";

export const app = express();

app.use(express.json());

app.use("/api/tasks", taskRouter);

app.use((_request: Request, response: Response): void => {
  response.status(404).json({
    message: "Route not found.",
  });
});

app.use(errorHandler);

export default app;
