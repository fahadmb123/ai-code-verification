import { taskService } from "../services/task.service"; 
import * as crypto from "crypto";


jest.mock("crypto", () => ({
  ...jest.requireActual("crypto"),
  randomUUID: jest.fn(),
}));

describe("Task Service - Unit Tests", () => {
  
  it("should create a new task successfully", () => {
    const newTaskData = {
      title: "Learn Jest",
      description: "Write the first test",
      status: "pending" as const
    };

    const createdTask = taskService.create(newTaskData);

    expect(createdTask).toBeDefined();
    expect(createdTask).toHaveProperty("id");
    expect(createdTask.title).toBe("Learn Jest");
    expect(createdTask.status).toBe("pending");
  });

  it("should use Jest to mock randomUUID", () => {
    const fakeId = "fake-uuid-999";
    
    
    (crypto.randomUUID as jest.Mock).mockReturnValue(fakeId);

    const taskData = {
      title: "Mocked Task",
      description: "Testing Jest Mocks",
      status: "pending" as const
    };

    const createdTask = taskService.create(taskData);

 
    expect(createdTask.id).toBe(fakeId);
  });

});