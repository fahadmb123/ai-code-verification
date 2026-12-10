import { z } from "zod";

export const createTaskSchema = z.object({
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
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
