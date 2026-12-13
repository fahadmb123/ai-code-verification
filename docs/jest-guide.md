# Jest Conversion Study Guide

## The Core Setup
- Jest: All-in-one Test Runner, Assertion Library (`expect().toBe()`), and Mocking Framework (`jest.spyOn()`, `jest.fn()`).
- Supertest: The HTTP Integration Tester (`request(app).post()`).

## Code Examples

### Unit Test
```typescript
import { taskService } from "../services/task.service";

describe("Task Service", () => {
  it("should create a task", () => {
    const data = { title: "Test", description: "Test", status: "pending" as const };
    const result = taskService.create(data);
    expect(result.title).toBe("Test");
  });
});
```
