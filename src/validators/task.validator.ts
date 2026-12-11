import { z } from "zod";

const taskBodySchema = z.object({
  title: z
    .string({
      required_error: "Title is required.",
      invalid_type_error: "Title must be a string.",
    })
    .trim()
    .min(1, "Title must not be empty."),
  description: z
    .string({
      required_error: "Description is required.",
      invalid_type_error: "Description must be a string.",
    })
    .trim()
    .min(1, "Description must not be empty."),
  status: z.enum(["pending", "completed"], {
    required_error: "Status is required.",
    invalid_type_error: "Status must be pending or completed.",
  }),
}).strict();

export const createTaskSchema = taskBodySchema;
export const updateTaskSchema = taskBodySchema;

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
