import request from "supertest";
import app from "../app";

describe("Task API - Integration Tests", () => {
  it("should create a task via POST /api/tasks", async () => {
    const newTask = {
      title: "Integration Task",
      description: "Testing with Supertest",
      status: "pending"
    };

    const response = await request(app)
      .post("/api/tasks")
      .send(newTask);

    expect(response.status).toBe(201);
    

    expect(response.body).toHaveProperty("id");
    expect(response.body.title).toBe("Integration Task");
  });
});