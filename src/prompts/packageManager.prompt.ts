import { select } from "@inquirer/prompts";
import { languages, packageManagers } from "../data/index.js";
import type { LanguageId, PackageManagerId } from "../types/index.js";
import { logger } from "../utils/logger.js";

export async function promptPackageManager(
  languageId: LanguageId
): Promise<PackageManagerId> {
  const language = languages.find((l) => l.id === languageId)!;
  const available = packageManagers.filter((pm) =>
    language.packageManagers.includes(pm.id)
  );

  // Auto-select if only one option
  if (available.length === 1) {
    logger.dim(`Package manager: ${available[0].displayName} (only option)`);
    return available[0].id;
  }

  return select({
    message: "Select a package manager:",
    choices: available.map((pm) => ({
      name: pm.displayName,
      value: pm.id,
      description: `${pm.installCommand} / ${pm.lockFile || "no lockfile"}`,
    })),
  });
}
