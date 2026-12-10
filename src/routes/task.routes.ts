import { Router } from "express";
import { createTask, getTasks } from "../controllers/task.controller";
import { validateBody } from "../middleware/validate";
import { createTaskSchema } from "../validators/task.validator";

export const taskRouter = Router();

taskRouter.post("/", validateBody(createTaskSchema), createTask);
taskRouter.get("/", getTasks);
