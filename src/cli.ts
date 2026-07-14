import { Command } from "commander";
import { runInteractiveFlow } from "./index.js";

export const program = new Command();

program
  .name("create-backend-wiser")
  .description(
    "Scaffold production-ready backend projects across 10 ecosystems"
  )
  .version("1.0.0")
  .argument("[project-name]", "Name for the new project")
  .action(async (projectName?: string) => {
    try {
      await runInteractiveFlow(projectName);
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.includes("User force closed")
      ) {
        console.log("\n  Cancelled.\n");
        process.exit(0);
      }
      console.error(error);
      process.exit(1);
    }
  });
