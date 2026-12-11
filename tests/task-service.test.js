import test from "node:test";
import assert from "node:assert/strict";
import { TaskService } from "../src/task-service.js";

const sample = { title: "Matematika gyakorlás", description: "Másodfokú egyenletek", dueDate: "2027-01-15", priority: "high" };

test("új feladat létrehozása alapértelmezett állapottal", () => {
  const service = new TaskService();
  const task = service.createTask(sample);
  assert.equal(task.title, sample.title);
  assert.equal(task.status, "todo");
  assert.ok(task.id);
});

test("feladatok listázása határidő szerint", () => {
  const service = new TaskService();
  service.createTask({ ...sample, dueDate: "2027-02-01" });
  service.createTask({ ...sample, title: "Történelem", dueDate: "2027-01-01" });
  assert.equal(service.listTasks()[0].title, "Történelem");
});

test("feladat lekérése azonosító alapján", () => {
  const service = new TaskService();
  const task = service.createTask(sample);
  assert.equal(service.getTask(task.id).id, task.id);
  assert.equal(service.getTask("missing"), null);
});

test("feladat módosítása", () => {
  const service = new TaskService();
  const task = service.createTask(sample);
  const updated = service.updateTask(task.id, { ...sample, title: "Fizika", status: "in-progress" });
  assert.equal(updated.title, "Fizika");
  assert.equal(updated.status, "in-progress");
});

test("feladat törlése", () => {
  const service = new TaskService();
  const task = service.createTask(sample);
  assert.equal(service.deleteTask(task.id), true);
  assert.equal(service.getTask(task.id), null);
});

test("üres cím elutasítása", () => {
  const service = new TaskService();
  assert.throws(() => service.createTask({ ...sample, title: " " }), /címe kötelező/);
});

test("túl hosszú cím elutasítása", () => {
  const service = new TaskService();
  assert.throws(() => service.createTask({ ...sample, title: "x".repeat(121) }), /120 karakter/);
});

test("érvénytelen prioritás elutasítása", () => {
  const service = new TaskService();
  assert.throws(() => service.createTask({ ...sample, priority: "urgent" }), /prioritás/);
});

test("érvénytelen határidő elutasítása", () => {
  const service = new TaskService();
  assert.throws(() => service.createTask({ ...sample, dueDate: "holnap" }), /határidőt/);
});
