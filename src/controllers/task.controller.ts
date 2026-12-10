import type { NextFunction, Request, RequestHandler, Response } from "express";
import { taskService } from "../services/task.service";

export const createTask: RequestHandler = (
  request: Request,
  response: Response,
  next: NextFunction,
): void => {
  try {
    const task = taskService.create(request.body);
    response.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

export const getTasks: RequestHandler = (
  _request: Request,
  response: Response,
  next: NextFunction,
): void => {
  try {
    response.status(200).json(taskService.findAll());
  } catch (error) {
    next(error);
  }
};
