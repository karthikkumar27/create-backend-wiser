import path from "node:path";
import fs from "fs-extra";
import { frameworks } from "../data/index.js";
import {
  renderTemplate,
  getTemplatesDir,
  buildTemplateContext,
} from "../template-engine/index.js";
import type { TemplateContext } from "../template-engine/context.js";
import { createSpinner } from "../utils/spinner.js";
import { logger } from "../utils/logger.js";
import type { UserSelection, TemplateManifest } from "../types/index.js";

export async function generateProject(
  selection: UserSelection
): Promise<void> {
  const spinner = createSpinner("Generating project...");
  spinner.start();

  try {
    const fw = frameworks.find((f) => f.id === selection.framework)!;
    const templatesDir = getTemplatesDir();
    const frameworkTemplateDir = path.join(templatesDir, fw.templateDir);
    const manifestPath = path.join(
      frameworkTemplateDir,
      "template.manifest.json"
    );

    // Check if manifest exists
    if (!(await fs.pathExists(manifestPath))) {
      spinner.fail(
        `Template manifest not found for ${fw.displayName}. This ecosystem may not be implemented yet.`
      );
      return;
    }

    // Read manifest
    const manifest: TemplateManifest = await fs.readJSON(manifestPath);
    const context = buildTemplateContext(selection);

    // Create output directory
    await fs.ensureDir(selection.outputDir);

    // Create declared directories
    for (const dir of manifest.directories) {
      await fs.ensureDir(path.join(selection.outputDir, dir));
    }

    // Process framework-specific files
    let filesGenerated = 0;
    for (const file of manifest.files) {
      if (file.condition && !evaluateCondition(file.condition, context)) {
        continue;
      }

      const templatePath = path.join(frameworkTemplateDir, file.template);
      if (!(await fs.pathExists(templatePath))) {
        continue;
      }

      const outputPath = resolveOutputPath(file.output, context);
      const content = await renderTemplate(templatePath, context);

      await fs.ensureDir(path.dirname(path.join(selection.outputDir, outputPath)));
      await fs.writeFile(
        path.join(selection.outputDir, outputPath),
        content,
        "utf-8"
      );
      filesGenerated++;
    }

    // Process shared files
    for (const file of manifest.sharedFiles) {
      if (file.condition && !evaluateCondition(file.condition, context)) {
        continue;
      }

      const templatePath = path.join(templatesDir, file.template);
      if (!(await fs.pathExists(templatePath))) {
        continue;
      }

      const outputPath = resolveOutputPath(file.output, context);
      const content = await renderTemplate(templatePath, context);

      await fs.ensureDir(path.dirname(path.join(selection.outputDir, outputPath)));
      await fs.writeFile(
        path.join(selection.outputDir, outputPath),
        content,
        "utf-8"
      );
      filesGenerated++;
    }

    const displayPath =
      path.resolve(selection.outputDir) === path.resolve(".")
        ? "current directory"
        : `./${selection.projectName}`;
    spinner.succeed(`Project created at ${displayPath} (${filesGenerated} files)`);
  } catch (error) {
    spinner.fail("Failed to generate project");
    logger.error(
      error instanceof Error ? error.message : "Unknown error occurred"
    );
    throw error;
  }
}

function evaluateCondition(
  condition: string,
  context: TemplateContext
): boolean {
  // Handle "hasExtra:docker" style conditions
  if (condition.startsWith("hasExtra:")) {
    const extra = condition.replace("hasExtra:", "");
    return context.extras?.includes(extra) ?? false;
  }

  // Handle direct boolean properties like "hasDocker", "generateTSD", "hasTesting"
  const value = (context as unknown as Record<string, unknown>)[condition];
  return Boolean(value);
}

function resolveOutputPath(
  outputTemplate: string,
  context: TemplateContext
): string {
  return outputTemplate.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    return String((context as unknown as Record<string, unknown>)[key] || key);
  });
}
