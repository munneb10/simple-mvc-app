import { IncomingMessage, ServerResponse } from "http";
import { TaskModel } from "../models/TaskModel";
import { renderView } from "../views/viewEngine";

export class TaskController {
  static getAll(_req: IncomingMessage, res: ServerResponse) {
    const tasks = TaskModel.getAll();
    const listHTML = tasks
      .map(t => `<li>${t.title} <a href="/tasks/delete/${t.id}">❌</a></li>`)
      .join("");
    const html = renderView("tasks", { tasks: listHTML });
    res.setHeader("Content-Type", "text/html");
    res.end(html);
  }

  static async create(req: IncomingMessage, res: ServerResponse) {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      const params = new URLSearchParams(body);
      const title = params.get("title") || "";
      if (title.trim()) TaskModel.create(title);
      res.statusCode = 302;
      res.setHeader("Location", "/tasks");
      res.end();
    });
  }

  static delete(req: IncomingMessage, res: ServerResponse) {
    const id = parseInt(req.url?.split("/").pop() || "0");
    TaskModel.delete(id);
    res.statusCode = 302;
    res.setHeader("Location", "/tasks");
    res.end();
  }
}
