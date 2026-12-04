import { program } from "commander";
import { registerConfigCommand } from "./commands/config";
import { registerInitCommand } from "./commands/init";
import { registerRunCommand } from "./commands/run";

program
  .name("forge")
  .description(
    "Autonomous CLI coding agent that plans, edits, and executes code directly from your terminal.",
  )
  .version("1.0.0");

registerRunCommand(program);
registerInitCommand(program);
registerConfigCommand(program);

program.parse();
