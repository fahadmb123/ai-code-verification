You are an experienced TypeScript backend developer.

Generate a simple Task Management REST API using Node.js, Express 5 and TypeScript.

Requirements:
1. Implement POST /api/tasks to create a task.
2. Implement GET /api/tasks to retrieve all tasks.
3. A task must contain id, title, description and status.
4. Status must only accept "pending" or "completed".
5. Use Zod for request validation.
6. Separate routes, controllers, services and validators.
7. Use proper TypeScript types.
8. Implement appropriate HTTP status codes.
9. Handle validation errors and unexpected errors.
10. Use an in-memory array for storage.
11. Do not introduce a database or authentication.
12. Follow maintainable coding practices.

Generate all required files in the existing project structure.

Important instructions:
- Do not modify package.json or tsconfig.json.
- Explain the responsibility of each generated file.
- Do not silently skip any requirement.
- Show the generated implementation and explain your decisions.