import { input } from "@inquirer/prompts";

export async function promptProjectName(
  defaultName?: string
): Promise<string> {
  return input({
    message: "Project name:",
    default: defaultName || "my-backend",
    validate: (value) => {
      if (!value.trim()) return "Project name is required";
      if (!/^[a-z0-9][a-z0-9._-]*$/.test(value)) {
        return "Use lowercase letters, numbers, dots, hyphens, or underscores (must start with letter or number)";
      }
      return true;
    },
  });
}
