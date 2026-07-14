import { select } from "@inquirer/prompts";
import { languages, frameworks } from "../data/index.js";
import type { LanguageId, FrameworkId } from "../types/index.js";
import { logger } from "../utils/logger.js";

export async function promptFramework(
  languageId: LanguageId
): Promise<FrameworkId> {
  const language = languages.find((l) => l.id === languageId)!;
  const available = frameworks.filter((fw) =>
    language.frameworks.includes(fw.id)
  );

  // Auto-select if only one option
  if (available.length === 1) {
    logger.dim(`Framework: ${available[0].displayName} (only option)`);
    return available[0].id;
  }

  return select({
    message: "Select a framework:",
    choices: available.map((fw) => ({
      name: fw.displayName,
      value: fw.id,
      description: fw.description,
    })),
  });
}
