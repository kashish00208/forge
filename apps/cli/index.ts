import { program } from "commander";
import figlet from "figlet";
import chalk from "chalk";

import { registerConfigCommand } from "../cli/commands/config.ts";
import { registerInitCommand } from "../cli/commands/init.ts";
import { registerRunCommand } from "../cli/commands/run.ts";
import { startInput } from "./ui/input.ts";

console.log(
  chalk.cyan(
    figlet.textSync("FORGE", {
      font: "ANSI Shadow",
      horizontalLayout: "default",
    }),
  ),
);

console.log(chalk.gray("       AI CODING AGENT\n"));
program
  .name("forge")
  .description("An autonomous AI coding agent for your terminal.")
  .version("1.0.0");

registerRunCommand(program);
registerInitCommand(program);
registerConfigCommand(program);
startInput(async (input: string) => {
  console.log(chalk.blue("You: ", input));
});

program.parse();
