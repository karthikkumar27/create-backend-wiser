import path from "node:path";
import { confirm } from "@inquirer/prompts";
import {
  promptProjectName,
  promptLanguage,
  promptPackageManager,
  promptFramework,
  promptDatabaseType,
  promptDatabase,
  promptORM,
  promptExtras,
  promptGenerateTSD,
} from "./prompts/index.js";
import { languages, frameworks, packageManagers, databases } from "./data/index.js";
import {
  printBanner,
  printSelectionSummary,
  printNextSteps,
  logger,
} from "./utils/logger.js";
import { validateSelection } from "./utils/validation.js";
import { generateProject } from "./generators/project.generator.js";
import type { UserSelection } from "./types/index.js";

export async function runInteractiveFlow(projectNameArg?: string) {
  printBanner();

  // Step 0: Project name
  const isCurrentDir = projectNameArg === ".";
  const projectName = isCurrentDir
    ? path.basename(path.resolve("."))
    : projectNameArg || (await promptProjectName());
  const outputDir = isCurrentDir
    ? path.resolve(".")
    : path.resolve(process.cwd(), projectName);

  // Step 1: Language
  const language = await promptLanguage();

  // Step 2: Package manager (filtered by language)
  const packageManager = await promptPackageManager(language);

  // Step 3: Framework (filtered by language)
  const framework = await promptFramework(language);

  // Step 4: Database type
  const databaseType = await promptDatabaseType();

  // Step 5: Database (filtered by framework + type)
  const database = await promptDatabase(framework, databaseType);

  // Step 5.5: ORM choice
  const orm = await promptORM(framework, database);

  // Step 6: Extras
  const extras = await promptExtras();

  // Step 7: TSD
  const generateTSD = await promptGenerateTSD();

  // Build selection
  const selection: UserSelection = {
    projectName,
    outputDir,
    language,
    framework,
    packageManager,
    databaseType,
    database,
    orm,
    extras,
    generateTSD,
  };

  // Validate
  validateSelection(selection);

  // Resolve display names for summary
  const langDisplay =
    languages.find((l) => l.id === language)?.displayName || language;
  const fwDisplay =
    frameworks.find((f) => f.id === framework)?.displayName || framework;
  const pmDisplay =
    packageManagers.find((p) => p.id === packageManager)?.displayName ||
    packageManager;
  const dbDisplay =
    databases.find((d) => d.id === database)?.displayName || database;

  printSelectionSummary({
    projectName,
    language: langDisplay,
    packageManager: pmDisplay,
    framework: fwDisplay,
    databaseType,
    database: dbDisplay,
    orm,
    extras,
    generateTSD,
  });

  // Confirm
  const confirmed = await confirm({
    message: "Generate project with these settings?",
    default: true,
  });

  if (!confirmed) {
    logger.warn("Aborted.");
    return;
  }

  // Generate
  await generateProject(selection);

  // Next steps
  const pm = packageManagers.find((p) => p.id === packageManager)!;
  const generateCommand =
    selection.orm === "prisma" ? `${pm.runCommand} prisma:generate` : undefined;
  printNextSteps(
    projectName,
    pm.installCommand,
    `${pm.runCommand} dev`,
    generateCommand,
    isCurrentDir
  );
}
