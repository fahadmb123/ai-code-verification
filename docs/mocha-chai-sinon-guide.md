# Mocha, Chai, Sinon, and Supertest Study Guide

## The Core Setup
- Mocha: The Test Runner (`describe`, `it`).
- Chai: The Assertion Library (`expect().to.equal()`).
- Sinon: The Mocking/Stubbing Library (`sinon.stub()`).
- Supertest: The HTTP Integration Tester (`request(app).post()`).

## Code Examples

### Unit Test
```typescript
import { expect } from "chai";
import { taskService } from "../services/task.service";

describe("Task Service", () => {
  it("should create a task", () => {
    const data = { title: "Test", description: "Test", status: "pending" as const };
    const result = taskService.create(data);
    expect(result.title).to.equal("Test");
  });
});
```
