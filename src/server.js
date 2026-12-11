import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { TaskService } from "./task-service.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, "../public");
const service = new TaskService();
const port = Number(process.env.PORT || 8080);

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

async function readBody(req) {
  let raw = "";
  for await (const chunk of req) raw += chunk;
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    throw new Error("A kérés törzse nem érvényes JSON.");
  }
}

async function serveStatic(pathname, res) {
  const requested = pathname === "/" ? "index.html" : pathname.slice(1);
  const normalized = path.normalize(requested).replace(/^\.\.(?:[\\/]|$)/, "");
  const filePath = path.resolve(publicDir, normalized);
  if (!filePath.startsWith(publicDir + path.sep) && filePath !== path.join(publicDir, "index.html")) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  try {
    const content = await readFile(filePath);
    const ext = path.extname(filePath);
    const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8" };
    res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" });
    res.end(content);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = url.pathname;

  if (req.method === "GET" && pathname === "/health") {
    return sendJson(res, 200, { status: "ok", service: "study-planner" });
  }

  if (pathname === "/api/tasks" && req.method === "GET") {
    return sendJson(res, 200, service.listTasks());
  }

  if (pathname === "/api/tasks" && req.method === "POST") {
    try {
      const task = service.createTask(await readBody(req));
      return sendJson(res, 201, task);
    } catch (error) {
      return sendJson(res, 400, { error: error.message });
    }
  }

  const taskMatch = pathname.match(/^\/api\/tasks\/([\w-]+)$/);
  if (taskMatch) {
    const id = taskMatch[1];
    if (req.method === "GET") {
      const task = service.getTask(id);
      return task ? sendJson(res, 200, task) : sendJson(res, 404, { error: "A feladat nem található." });
    }
    if (req.method === "PUT") {
      try {
        const task = service.updateTask(id, await readBody(req));
        return task ? sendJson(res, 200, task) : sendJson(res, 404, { error: "A feladat nem található." });
      } catch (error) {
        return sendJson(res, 400, { error: error.message });
      }
    }
    if (req.method === "DELETE") {
      return service.deleteTask(id) ? (res.writeHead(204), res.end()) : sendJson(res, 404, { error: "A feladat nem található." });
    }
  }

  if (req.method === "GET") return serveStatic(pathname, res);
  return sendJson(res, 405, { error: "Nem támogatott HTTP-metódus." });
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Study Planner elindult: http://0.0.0.0:${port}`);
});
