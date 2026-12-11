import type { RequestHandler } from "express";
import { taskService } from "../services/task.service";
import type { Task } from "../types/task.types";
import type { CreateTaskInput, UpdateTaskInput } from "../validators/task.validator";

type TaskIdParams = { id: string };
type ErrorResponse = { message: string };

export const createTask: RequestHandler<
  Record<string, never>,
  Task,
  CreateTaskInput
> = (request, response): void => {
  const task = taskService.create(request.body);
  response.status(201).location(`/api/tasks/${task.id}`).json(task);
};

export const getTasks: RequestHandler<
  Record<string, never>,
  Task[]
> = (_request, response): void => {
  response.status(200).json(taskService.findAll());
};

export const getTask: RequestHandler<
  TaskIdParams,
  Task | ErrorResponse
> = (request, response): void => {
  const task = taskService.findById(request.params.id);
  if (!task) {
    response.status(404).json({ message: "Task not found." });
    return;
  }

  response.status(200).json(task);
};

export const updateTask: RequestHandler<
  TaskIdParams,
  Task | ErrorResponse,
  UpdateTaskInput
> = (request, response): void => {
  const task = taskService.update(request.params.id, request.body);
  if (!task) {
    response.status(404).json({ message: "Task not found." });
    return;
  }

  response.status(200).json(task);
};

export const deleteTask: RequestHandler<
  TaskIdParams,
  void | ErrorResponse
> = (request, response): void => {
  if (!taskService.delete(request.params.id)) {
    response.status(404).json({ message: "Task not found." });
    return;
  }

  response.status(204).end();
};
