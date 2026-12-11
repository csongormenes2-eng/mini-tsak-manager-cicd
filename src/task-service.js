import { randomUUID } from "node:crypto";

const ALLOWED_STATUSES = new Set(["todo", "in-progress", "done"]);
const ALLOWED_PRIORITIES = new Set(["low", "medium", "high"]);

export class TaskService {
  constructor() {
    this.tasks = new Map();
  }

  listTasks() {
    return [...this.tasks.values()].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  }

  getTask(id) {
    return this.tasks.get(id) ?? null;
  }

  createTask(input = {}) {
    const data = this.validate(input);
    const task = {
      id: randomUUID(),
      title: data.title,
      description: data.description,
      dueDate: data.dueDate,
      priority: data.priority,
      status: data.status,
      createdAt: new Date().toISOString()
    };
    this.tasks.set(task.id, task);
    return task;
  }

  updateTask(id, input = {}) {
    const current = this.getTask(id);
    if (!current) return null;
    const data = this.validate(input);
    const updated = { ...current, ...data };
    this.tasks.set(id, updated);
    return updated;
  }

  deleteTask(id) {
    return this.tasks.delete(id);
  }

  validate(input) {
    const title = typeof input.title === "string" ? input.title.trim() : "";
    const description = typeof input.description === "string" ? input.description.trim() : "";
    const dueDate = typeof input.dueDate === "string" ? input.dueDate : "";
    const priority = input.priority ?? "medium";
    const status = input.status ?? "todo";

    if (!title) throw new Error("A feladat címe kötelező.");
    if (title.length > 120) throw new Error("A cím legfeljebb 120 karakter lehet.");
    if (description.length > 500) throw new Error("A leírás legfeljebb 500 karakter lehet.");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dueDate) || Number.isNaN(Date.parse(dueDate))) {
      throw new Error("Érvényes határidőt kell megadni (ÉÉÉÉ-HH-NN).");
    }
    if (!ALLOWED_PRIORITIES.has(priority)) throw new Error("Érvénytelen prioritás.");
    if (!ALLOWED_STATUSES.has(status)) throw new Error("Érvénytelen állapot.");

    return { title, description, dueDate, priority, status };
  }
}
