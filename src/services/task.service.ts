import { randomUUID } from "node:crypto";
import type { Task } from "../types/task.types";
import type {
  CreateTaskInput,
  UpdateTaskInput,
} from "../validators/task.validator";

// In-memory storage is intentionally process-local and is lost when the server restarts.
const tasks: Task[] = [];

export const taskService = {
  create(input: CreateTaskInput): Task {
    const task: Task = {
      id: randomUUID(),
      title: input.title,
      description: input.description,
      status: input.status,
      createdAt: new Date().toISOString(),
    };

    tasks.push(task);
    return task;
  },

  findAll(): Task[] {
    return tasks.map((task) => ({ ...task }));
  },

  findById(id: string): Task | undefined {
    const task = tasks.find((item) => item.id === id);
    return task ? { ...task } : undefined;
  },

  update(id: string, input: UpdateTaskInput): Task | undefined {
    const task = tasks.find((item) => item.id === id);
    if (!task) {
      return undefined;
    }

    task.title = input.title;
    task.description = input.description;
    task.status = input.status;
    return { ...task };
  },

  delete(id: string): boolean {
    const index = tasks.findIndex((task) => task.id === id);
    if (index === -1) {
      return false;
    }

    tasks.splice(index, 1);
    return true;
  },
};
