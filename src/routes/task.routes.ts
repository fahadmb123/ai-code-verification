import { Router } from "express";
import {
  createTask,
  deleteTask,
  getTask,
  getTasks,
  updateTask,
} from "../controllers/task.controller";
import { validateBody } from "../middleware/validate";
import {
  createTaskSchema,
  updateTaskSchema,
} from "../validators/task.validator";

export const taskRouter = Router();

taskRouter.post("/", validateBody(createTaskSchema), createTask);
taskRouter.get("/", getTasks);
taskRouter.get("/:id", getTask);
taskRouter.put("/:id", validateBody(updateTaskSchema), updateTask);
taskRouter.delete("/:id", deleteTask);
