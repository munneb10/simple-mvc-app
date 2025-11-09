import { IncomingMessage, ServerResponse } from "http";
import { TaskController } from "../controllers/TaskController";

export function router(req: IncomingMessage, res: ServerResponse) {
  const { method, url } = req;

  if (url === "/" && method === "GET") {
    res.statusCode = 302;
    res.setHeader("Location", "/tasks");
    res.end();
    return;
  }

  if (url === "/tasks" && method === "GET") {
    return TaskController.getAll(req, res);
  }

  if (url === "/tasks" && method === "POST") {
    return TaskController.create(req, res);
  }

  if (url?.startsWith("/tasks/delete/") && method === "GET") {
    return TaskController.delete(req, res);
  }

  res.statusCode = 404;
  res.setHeader("Content-Type", "text/plain");
  res.end("404 Not Found");
}
