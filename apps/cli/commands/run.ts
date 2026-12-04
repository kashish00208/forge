import type { Command } from "commander";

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
