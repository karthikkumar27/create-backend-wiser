import { checkbox, confirm } from "@inquirer/prompts";
import { extras } from "../data/index.js";
import type { ExtraId } from "../types/index.js";

export async function promptExtras(): Promise<ExtraId[]> {
  return checkbox({
    message: "Select extras (space to toggle, enter to confirm):",
    choices: extras.map((extra) => ({
      name: extra.displayName,
      value: extra.id,
      checked: ["cors", "health-check", "docker", "linting", "testing"].includes(extra.id),
      description: extra.description,
    })),
  });
}

export async function promptGenerateTSD(): Promise<boolean> {
  return confirm({
    message: "Generate Technical Standards Document (TSD)?",
    default: true,
  });
}
