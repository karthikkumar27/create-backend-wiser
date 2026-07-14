import { z } from "zod";

export const userSelectionSchema = z.object({
  projectName: z
    .string()
    .min(1, "Project name is required")
    .regex(
      /^[a-z0-9][a-z0-9._-]*$/,
      "Project name must start with lowercase letter or number and contain only lowercase letters, numbers, dots, hyphens, and underscores"
    ),
  outputDir: z.string().min(1),
  language: z.string().min(1),
  framework: z.string().min(1),
  packageManager: z.string().min(1),
  databaseType: z.enum(["sql", "nosql"]),
  database: z.string().min(1),
  extras: z.array(z.string()),
  generateTSD: z.boolean(),
});

export function validateSelection(
  selection: unknown
): asserts selection is z.infer<typeof userSelectionSchema> {
  userSelectionSchema.parse(selection);
}
