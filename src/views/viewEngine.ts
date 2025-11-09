import fs from "fs";
import path from "path";

export function renderView(name: string, data: Record<string, any>): string {
  const filePath = path.join(__dirname, `${name}.html`);
  let template = fs.readFileSync(filePath, "utf-8");

  // Replace {{key}} with values
  template = template.replace(/{{\s*(\w+)\s*}}/g, (_, key) => data[key] ?? "");

  return template;
}
