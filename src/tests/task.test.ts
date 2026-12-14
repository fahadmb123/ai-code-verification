import { expect } from "chai";
import { describe, it } from "mocha";
import sinon from "sinon";
import crypto from "crypto";
import { taskService } from "../services/task.service";

describe("Backend Unit Tests (Mocha, Chai, Sinon)", () => {
  
  it("should create a new task successfully using Chai", () => {
    const newTaskData = {
      title: "Learn Mocha",
      description: "Write the first test",
      status: "pending" as const
    };

    const createdTask = taskService.create(newTaskData);

    expect(createdTask).to.be.an("object");
    expect(createdTask).to.have.property("id");
    expect(createdTask.title).to.equal("Learn Mocha");
  });

  it("should use Sinon to stub randomUUID", () => {
    const fakeId = "fake-uuid-999";
    const stub = sinon.stub(crypto, "randomUUID").returns(fakeId as any);

    const taskData = {
      title: "Mocked Task",
      description: "Testing Sinon",
      status: "pending" as const
    };

    const createdTask = taskService.create(taskData);

    expect(createdTask.id).to.equal(fakeId);
    
    stub.restore(); 
  });

  it("should give tasks in the array using Chai", () => {
    const tasks = taskService.findAll();

    expect(tasks).to.be.an("array");
    expect(tasks.length).to.be.equal(1);
  });

});