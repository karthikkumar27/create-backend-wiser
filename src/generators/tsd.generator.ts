import path from "node:path";
import fs from "fs-extra";
import { renderTemplate, getTemplatesDir } from "../template-engine/index.js";
import type { TemplateContext } from "../template-engine/context.js";
import { logger } from "../utils/logger.js";

export async function generateTSD(
  outputDir: string,
  context: TemplateContext
): Promise<void> {
  const templatesDir = getTemplatesDir();
  const tsdTemplatePath = path.join(
    templatesDir,
    "_shared/tsd/TECHNICAL_STANDARDS.md.hbs"
  );

  if (!(await fs.pathExists(tsdTemplatePath))) {
    logger.warn("TSD template not found — skipping TSD generation");
    return;
  }

  const docsDir = path.join(outputDir, "docs");
  await fs.ensureDir(docsDir);

  const content = await renderTemplate(tsdTemplatePath, context);
  await fs.writeFile(path.join(docsDir, "TECHNICAL_STANDARDS.md"), content, "utf-8");

  logger.success("TSD generated at docs/TECHNICAL_STANDARDS.md");
}
