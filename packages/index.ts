import Anthropic from "@anthropic-ai/sdk";
import * as fs from "node:fs";
import * as path from "node:path";

const client = new Anthropic();
const CWD = process.cwd();

const tools: Anthropic.Tool[] = [
  {
    name: "read",
    description: "Read file contents with line numbers.",
    input_schema: {
      type: "object",
      properties: {
        path: { type: "string" },
        offset: { type: "number", description: "1-indexed start line" },
        limit: { type: "number", description: "Max lines to read" },
      },
      required: ["path"],
    },
  },
  {
    name: "edit",
    description: "Replace an exact unique string in a file.",
    input_schema: {
      type: "object",
      properties: {
        path: { type: "string" },
        oldText: { type: "string" },
        newText: { type: "string" },
      },
      required: ["path", "oldText", "newText"],
    },
  },
  // Add `write` and `bash` schemas here
];

function runTool(name: string, input: any): string {
  try {
    if (name === "read") {
      const fullPath = path.resolve(CWD, input.path);
      const lines = fs.readFileSync(fullPath, "utf-8").split("\n");
      const start = Math.max(0, (input.offset ?? 1) - 1);
      const slice = lines.slice(start, start + (input.limit ?? 200));
      return slice.map((l, i) => `${start + i + 1} | ${l}`).join("\n");
    }
    if (name === "edit") {
      const fullPath = path.resolve(CWD, input.path);
      const content = fs.readFileSync(fullPath, "utf-8");
      const parts = content.split(input.oldText);
      if (parts.length === 1) return "Error: oldText not found in file.";
      if (parts.length > 2) return `Error: oldText matched ${parts.length - 1} times. Provide more context.`;
      fs.writeFileSync(fullPath, parts.join(input.newText), "utf-8");
      return "Successfully edited file.";
    }
    return `Unknown tool: ${name}`;
  } catch (err: any) {
    return `Tool error: ${err.message}`;
  }
}