import path from "node:path";
import fs from "fs-extra";
import { renderTemplate, getTemplatesDir } from "../template-engine/index.js";
import type { TemplateContext } from "../template-engine/context.js";

export async function generateSharedFile(
  outputDir: string,
  templateRelativePath: string,
  outputRelativePath: string,
  context: TemplateContext
): Promise<boolean> {
  const templatesDir = getTemplatesDir();
  const templatePath = path.join(templatesDir, templateRelativePath);

  if (!(await fs.pathExists(templatePath))) {
    return false;
  }

  const content = await renderTemplate(templatePath, context);
  const outputPath = path.join(outputDir, outputRelativePath);

  await fs.ensureDir(path.dirname(outputPath));
  await fs.writeFile(outputPath, content, "utf-8");
  return true;
}
