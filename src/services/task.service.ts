import { randomUUID } from "node:crypto";
import type { Task } from "../types/task.types";
import type { CreateTaskInput } from "../validators/task.validator";

const tasks: Task[] = [];

export const taskService = {
  create(input: CreateTaskInput): Task {
    const task: Task = {
      id: randomUUID(),
      title: input.title,
      description: input.description,
      status: input.status,
    };

    tasks.push(task);
    return task;
  },

  findAll(): Task[] {
    return tasks.map((task) => ({ ...task }));
  },
};
