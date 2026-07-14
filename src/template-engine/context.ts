import type { UserSelection, NamingConventionSet } from "../types/index.js";
import {
  languages,
  frameworks,
  packageManagers,
  databases,
} from "../data/index.js";
import { namingConventions } from "../data/naming-conventions.js";
import { bestPractices } from "../data/best-practices.js";

export interface TemplateContext {
  // Project
  projectName: string;
  projectNamePascal: string;
  projectNameSnake: string;
  projectNameKebab: string;
  projectNameCamel: string;

  // Stack
  language: string;
  languageDisplayName: string;
  framework: string;
  frameworkDisplayName: string;
  packageManager: string;
  database: string;
  databaseDisplayName: string;
  databaseType: string;
  fileExtension: string;
  orm: string;

  // Database
  dbPort: number;
  dbConnectionString: string;
  dbDockerImage: string;

  // ORM Flags
  usePrisma: boolean;
  useTypeOrm: boolean;
  useMongoose: boolean;

  // Prisma v7 specific
  prismaAdapter?: string;
  prismaDriver?: string;
  prismaAdapterClass?: string;
  prismaDriverClass?: string;

  // Package manager
  installCommand: string;
  runCommand: string;
  lockFile: string;

  // Port
  defaultPort: number;

  // Extras as boolean flags
  hasJwt: boolean;
  hasOauth2: boolean;
  hasSwagger: boolean;
  hasScalar: boolean;
  hasCors: boolean;
  hasHealthCheck: boolean;
  hasDocker: boolean;
  hasLogging: boolean;
  hasTesting: boolean;
  hasLinting: boolean;
  hasKafka: boolean;
  hasRabbitmq: boolean;
  hasSwaggerOrScalar: boolean;
  extras: string[];

  // TSD
  generateTSD: boolean;
  namingConventions: NamingConventionSet;
  bestPractices: Array<{ title: string; items: string[] }>;
}

function toPascalCase(str: string): string {
  return str
    .replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ""))
    .replace(/^(.)/, (c) => c.toUpperCase());
}

function toSnakeCase(str: string): string {
  return str.replace(/[-\s]+/g, "_").toLowerCase();
}

function toKebabCase(str: string): string {
  return str.replace(/[_\s]+/g, "-").toLowerCase();
}

function toCamelCase(str: string): string {
  return str
    .replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ""))
    .replace(/^(.)/, (c) => c.toLowerCase());
}

function getPrismaV7AdapterInfo(database: string): {
  prismaAdapter?: string;
  prismaDriver?: string;
  prismaAdapterClass?: string;
  prismaDriverClass?: string;
} {
  switch (database) {
    case "postgresql":
      return {
        prismaAdapter: "@prisma/adapter-pg",
        prismaDriver: "pg",
        prismaAdapterClass: "PrismaPg",
        prismaDriverClass: "Pool",
      };
    case "mysql":
      return {
        prismaAdapter: "@prisma/adapter-mariadb",
        prismaDriver: "mariadb",
        prismaAdapterClass: "PrismaMariaDb",
        prismaDriverClass: "mariadb",
      };
    case "mariadb":
      return {
        prismaAdapter: "@prisma/adapter-mariadb",
        prismaDriver: "mariadb",
        prismaAdapterClass: "PrismaMariaDb",
        prismaDriverClass: "mariadb", // mariadb.createPool
      };
    case "sqlite":
      return {
        prismaAdapter: "@prisma/adapter-better-sqlite3",
        prismaDriver: "better-sqlite3",
        prismaAdapterClass: "PrismaBetterSqlite3",
        prismaDriverClass: "Database",
      };
    case "sql-server":
      return {
        prismaAdapter: "@prisma/adapter-mssql",
        prismaDriver: "mssql",
        prismaAdapterClass: "PrismaMssql",
        prismaDriverClass: "ConnectionPool",
      };
    default:
      return {};
  }
}

export function buildTemplateContext(
  selection: UserSelection
): TemplateContext {
  const lang = languages.find((l) => l.id === selection.language)!;
  const fw = frameworks.find((f) => f.id === selection.framework)!;
  const pm = packageManagers.find((p) => p.id === selection.packageManager)!;
  const db = databases.find((d) => d.id === selection.database)!;

  // Replace placeholders in connection string
  const dbConnectionString = db.connectionStringTemplate
    .replace(/\{\{dbUser\}\}/g, "postgres")
    .replace(/\{\{dbPassword\}\}/g, "password")
    .replace(/\{\{dbHost\}\}/g, "localhost")
    .replace(/\{\{dbPort\}\}/g, String(db.defaultPort))
    .replace(/\{\{dbName\}\}/g, toSnakeCase(selection.projectName));

  const prismaAdapterInfo = selection.orm === "prisma" ? getPrismaV7AdapterInfo(selection.database) : {};

  return {
    projectName: selection.projectName,
    projectNamePascal: toPascalCase(selection.projectName),
    projectNameSnake: toSnakeCase(selection.projectName),
    projectNameKebab: toKebabCase(selection.projectName),
    projectNameCamel: toCamelCase(selection.projectName),

    language: selection.language,
    languageDisplayName: lang.displayName,
    framework: selection.framework,
    frameworkDisplayName: fw.displayName,
    packageManager: selection.packageManager,
    database: selection.database,
    databaseDisplayName: db.displayName,
    databaseType: selection.databaseType,
    fileExtension: lang.fileExtension,
    orm: selection.orm,

    dbPort: db.defaultPort,
    dbConnectionString,
    dbDockerImage: db.dockerImage,

    usePrisma: selection.orm === "prisma",
    useTypeOrm: selection.orm === "typeorm",
    useMongoose: selection.orm === "mongoose",

    ...prismaAdapterInfo,

    installCommand: pm.installCommand,
    runCommand: pm.runCommand,
    lockFile: pm.lockFile,

    defaultPort: fw.defaultPort,

    hasJwt: selection.extras.includes("jwt"),
    hasOauth2: selection.extras.includes("oauth2"),
    hasSwagger: selection.extras.includes("swagger"),
    hasScalar: selection.extras.includes("scalar"),
    hasCors: selection.extras.includes("cors"),
    hasHealthCheck: selection.extras.includes("health-check"),
    hasDocker: selection.extras.includes("docker"),
    hasLogging: selection.extras.includes("logging"),
    hasTesting: selection.extras.includes("testing"),
    hasLinting: selection.extras.includes("linting"),
    hasKafka: selection.extras.includes("kafka"),
    hasRabbitmq: selection.extras.includes("rabbitmq"),
    hasSwaggerOrScalar: selection.extras.includes("swagger") || selection.extras.includes("scalar"),
    extras: selection.extras,

    generateTSD: selection.generateTSD,
    namingConventions: namingConventions[selection.language],
    bestPractices: bestPractices[selection.language],
  };
}
