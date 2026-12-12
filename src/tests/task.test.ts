import { expect } from "chai";
import { taskService } from "../services/task.service"; 
import { describe, it } from "mocha";
import sinon from "sinon";
import crypto from "crypto";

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
  })


  it("should use Sinon to stub randomUUID", () => {
    // 1. ARRANGE: Stub the crypto module
    const fakeId = "fake-uuid-999";
    const stub = sinon.stub(crypto, "randomUUID").returns(fakeId as any);

    const taskData = {
      title: "Mocked Task",
      description: "Testing Sinon",
      status: "pending" as const
    };

    // 2. ACT
    const createdTask = taskService.create(taskData);

    // 3. ASSERT
    expect(createdTask.id).to.equal(fakeId);
    
    // 4. RESTORE: Always restore the stub so it doesn't break other tests!
    stub.restore(); 
  });

});