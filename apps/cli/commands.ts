import type { Command } from "commander";

export function registerConfigCommand(program: Command): void {
  program
    .command("config")
    .description("Manage Forge configuration")
    .action(() => {
      console.log("Forge configuration");
    });
}

export function registerInitCommand(program: Command): void {
  program
    .command("init")
    .description("Initialize Forge in the current project")
    .action(() => {
      console.log("Initializing Forge...");
    });
}
export function registerRunCommand(program: Command): void {
  program
    .command("run")
    .description("Start an AI coding agent task")
    .argument("[prompt...]", "Task for Forge to execute")
    .action(async (prompt: string[]) => {
      const task = prompt.join(" ");

      if (!task.trim()) {
        console.log("Please provide a task for Forge.");
        return;
      }

      console.log(`Forge received task: ${task}`);
    });
}