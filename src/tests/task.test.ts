import { expect } from "chai";
import { taskService } from "../services/task.service"; 
import { describe, it } from "mocha";


describe("Task Service - Unit Tests", () => {
  
  it("should create a new task successfully", () => {
    // 1. ARRANGE
    const newTaskData = {
      title: "Learn Mocha",
      description: "Write the first test",
      status: "pending" as const
    };

    // 2. ACT
    const createdTask = taskService.create(newTaskData);

    // 3. ASSERT
    expect(createdTask).to.be.an("object");
    expect(createdTask).to.have.property("id");
    expect(createdTask.title).to.equal("Learn Mocha");
    expect(createdTask.status).to.equal("pending");
  });

});