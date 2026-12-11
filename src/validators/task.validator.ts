import { z } from "zod";

const taskBodySchema = z.strictObject({
  title: z
    .string({
      error: (issue) =>
        issue.input === undefined
          ? "Title is required."
          : "Title must be a string.",
    })
    .trim()
    .min(1, "Title must not be empty."),
  description: z
    .string({
      error: (issue) =>
        issue.input === undefined
          ? "Description is required."
          : "Description must be a string.",
    })
    .trim()
    .min(1, "Description must not be empty."),
  status: z.enum(["pending", "completed"], {
    error: (issue) =>
      issue.input === undefined
        ? "Status is required."
        : "Status must be pending or completed.",
  }),
});

export const createTaskSchema = taskBodySchema;
export const updateTaskSchema = taskBodySchema;

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
