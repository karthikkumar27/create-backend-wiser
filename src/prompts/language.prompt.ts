import { select } from "@inquirer/prompts";
import { languages } from "../data/index.js";
import type { LanguageId } from "../types/index.js";

export async function promptLanguage(): Promise<LanguageId> {
  return select({
    message: "Select a language:",
    choices: languages.map((lang) => ({
      name: lang.displayName,
      value: lang.id,
      description: lang.description,
    })),
  });
}
