import type { Command } from "commander";

export function registerInitCommand(program: Command): void {
  program
    .command("init")
    .description("Initialize Forge in the current project")
    .action(() => {
      console.log("Initializing Forge...");
    });
}
