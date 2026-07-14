/**
 * Smoke test: scaffolds test projects for all 4 supported frameworks
 * to verify the full generation pipeline works.
 */
import path from "node:path";
import fs from "fs-extra";
import { generateProject } from "../src/generators/project.generator.js";
import type { UserSelection } from "../src/types/index.js";

const TEST_DIR = path.resolve(import.meta.dirname, "../.test-output");

interface TestCase {
  name: string;
  selection: UserSelection;
  expectedFiles: string[];
}

const testCases: TestCase[] = [
  {
    name: "Express + PostgreSQL (JS/TS)",
    selection: {
      projectName: "test-express",
      outputDir: path.join(TEST_DIR, "test-express"),
      language: "javascript-typescript",
      framework: "express",
      packageManager: "npm",
      databaseType: "sql",
      database: "postgresql",
      extras: ["jwt", "swagger", "docker", "testing", "linting"],
      generateTSD: true,
    },
    expectedFiles: [
      "package.json",
      "tsconfig.json",
      "src/app.ts",
      "src/index.ts",
      "Dockerfile",
      "docker-compose.yml",
      "README.md",
      ".env.example",
      "docs/TECHNICAL_STANDARDS.md",
      ".gitignore",
    ],
  },
  {
    name: "NestJS + MongoDB (JS/TS)",
    selection: {
      projectName: "test-nestjs",
      outputDir: path.join(TEST_DIR, "test-nestjs"),
      language: "javascript-typescript",
      framework: "nestjs",
      packageManager: "pnpm",
      databaseType: "nosql",
      database: "mongodb",
      extras: ["swagger", "docker", "linting"],
      generateTSD: true,
    },
    expectedFiles: [
      "package.json",
      "tsconfig.json",
      "nest-cli.json",
      "src/main.ts",
      "src/app.module.ts",
      "Dockerfile",
      "docker-compose.yml",
      "README.md",
      ".env.example",
      "docs/TECHNICAL_STANDARDS.md",
      ".gitignore",
    ],
  },
  {
    name: "FastAPI + PostgreSQL (Python)",
    selection: {
      projectName: "test-fastapi",
      outputDir: path.join(TEST_DIR, "test-fastapi"),
      language: "python-fastapi",
      framework: "fastapi",
      packageManager: "pip",
      databaseType: "sql",
      database: "postgresql",
      extras: ["jwt", "docker"],
      generateTSD: true,
    },
    expectedFiles: [
      "requirements.txt",
      "pyproject.toml",
      "app/main.py",
      "app/config/settings.py",
      "app/config/database.py",
      "app/routers/health.py",
      "Dockerfile",
      "docker-compose.yml",
      "README.md",
      ".env.example",
      "docs/TECHNICAL_STANDARDS.md",
      ".gitignore",
    ],
  },
  {
    name: "Gin + PostgreSQL (Go)",
    selection: {
      projectName: "test-gin",
      outputDir: path.join(TEST_DIR, "test-gin"),
      language: "go",
      framework: "gin",
      packageManager: "go-modules",
      databaseType: "sql",
      database: "postgresql",
      extras: ["docker", "logging"],
      generateTSD: false,
    },
    expectedFiles: [
      "go.mod",
      "main.go",
      "config/config.go",
      "config/database.go",
      "handlers/health.go",
      "routes/routes.go",
      "Dockerfile",
      "docker-compose.yml",
      "README.md",
      ".env.example",
      ".gitignore",
    ],
  },
];

async function runAllTests() {
  await fs.remove(TEST_DIR);

  let totalPassed = 0;
  let totalFailed = 0;

  for (const tc of testCases) {
    console.log(`\n=== ${tc.name} ===`);
    try {
      await generateProject(tc.selection);

      for (const file of tc.expectedFiles) {
        const fullPath = path.join(tc.selection.outputDir, file);
        if (await fs.pathExists(fullPath)) {
          const stat = await fs.stat(fullPath);
          console.log(`  ✓ ${file} (${stat.size}B)`);
          totalPassed++;
        } else {
          console.log(`  ✗ ${file} — MISSING`);
          totalFailed++;
        }
      }
    } catch (err) {
      console.error(`  ✗ GENERATION FAILED:`, err);
      totalFailed += tc.expectedFiles.length;
    }
  }

  console.log(`\n========================================`);
  console.log(`Total: ${totalPassed} passed, ${totalFailed} failed`);
  console.log(`========================================\n`);

  await fs.remove(TEST_DIR);

  if (totalFailed > 0) {
    process.exit(1);
  }
}

runAllTests().catch((err) => {
  console.error("Smoke tests failed:", err);
  process.exit(1);
});
