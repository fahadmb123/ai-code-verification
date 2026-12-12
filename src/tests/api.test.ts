import { describe, it } from "mocha";
import { expect } from "chai";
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

    // Assert the HTTP status
    expect(response.status).to.equal(201);
    
    // Assert the response body
    expect(response.body).to.have.property("id");
    expect(response.body.title).to.equal("Integration Task");
  });
});