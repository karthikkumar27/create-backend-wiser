import chalk from "chalk";

export const logger = {
  info: (msg: string) => console.log(chalk.blue("  ℹ"), msg),
  success: (msg: string) => console.log(chalk.green("  ✔"), msg),
  warn: (msg: string) => console.log(chalk.yellow("  ⚠"), msg),
  error: (msg: string) => console.log(chalk.red("  ✖"), msg),
  dim: (msg: string) => console.log(chalk.dim(`    ${msg}`)),
  blank: () => console.log(),
};

export function printBanner() {
  console.log();
  console.log(
    chalk.bold.cyan("  create-backend-wiser"),
    chalk.dim("— scaffold production-ready backends")
  );
  console.log(chalk.dim("  ─────────────────────────────────────────"));
  console.log();
}

export function printSelectionSummary(selection: {
  projectName: string;
  language: string;
  packageManager: string;
  framework: string;
  databaseType: string;
  database: string;
  orm: string;
  extras: string[];
  generateTSD: boolean;
}) {
  console.log();
  console.log(chalk.bold("  Summary"));
  console.log(chalk.dim("  ─────────────────────────────────────────"));
  console.log(`  ${chalk.dim("Project:")}      ${chalk.white(selection.projectName)}`);
  console.log(`  ${chalk.dim("Language:")}     ${chalk.white(selection.language)}`);
  console.log(`  ${chalk.dim("Pkg Manager:")} ${chalk.white(selection.packageManager)}`);
  console.log(`  ${chalk.dim("Framework:")}   ${chalk.white(selection.framework)}`);
  console.log(`  ${chalk.dim("Database:")}    ${chalk.white(selection.database)} ${chalk.dim(`(${selection.databaseType})`)}`);
  console.log(`  ${chalk.dim("ORM:")}         ${chalk.white(selection.orm !== "none" ? selection.orm : "none")}`);
  console.log(`  ${chalk.dim("Extras:")}      ${chalk.white(selection.extras.join(", ") || "none")}`);
  console.log(`  ${chalk.dim("TSD:")}         ${chalk.white(selection.generateTSD ? "Yes" : "No")}`);
  console.log(chalk.dim("  ─────────────────────────────────────────"));
  console.log();
}

export function printNextSteps(
  projectName: string,
  installCommand: string,
  runCommand: string,
  generateCommand?: string,
  isCurrentDir = false
) {
  console.log();
  console.log(chalk.bold("  Next steps:"));
  if (!isCurrentDir) {
    console.log(chalk.dim(`    cd ${projectName}`));
  }
  console.log(chalk.dim(`    ${installCommand}`));
  if (generateCommand) {
    console.log(chalk.dim(`    ${generateCommand}`));
  }
  console.log(chalk.dim(`    ${runCommand}`));
  console.log();
}
