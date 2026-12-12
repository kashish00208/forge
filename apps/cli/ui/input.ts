import readline from "node:readline";
import chalk from "chalk";

export function startInput(onSubmit: (input: string) => Promise<void>) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: chalk.green("❯ "),
  });

  rl.prompt();

  rl.on("line", async (line) => {
    const input = line.trim();

    if (!input) {
      rl.prompt();
      return;
    }

    if (input === "/exit" || input === "/quit") {
      rl.close();
      return;
    }

    try {
      await onSubmit(input);
    } catch (error) {
      console.error(chalk.red("Error:"), error);
    }

    rl.prompt();
  });

  rl.on("close", () => {
    console.log(chalk.gray("\nGoodbye!"));
    process.exit(0);
  });
}
