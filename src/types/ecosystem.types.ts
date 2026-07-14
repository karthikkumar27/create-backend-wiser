// ── Language Identifiers ─────────────────────────────────

export type LanguageId =
  | "javascript-typescript"
  | "java"
  | "python-django"
  | "python-fastapi"
  | "csharp"
  | "php"
  | "ruby"
  | "go"
  | "kotlin"
  | "rust";

// ── Framework Identifiers ────────────────────────────────

export type FrameworkId =
  | "express"
  | "nestjs"
  | "spring-boot"
  | "django"
  | "fastapi"
  | "aspnet-core"
  | "laravel"
  | "rails"
  | "gin"
  | "ktor"
  | "actix-web";

// ── Package Manager Identifiers ──────────────────────────

export type PackageManagerId =
  | "npm"
  | "yarn"
  | "pnpm"
  | "maven"
  | "gradle"
  | "pip"
  | "poetry"
  | "nuget"
  | "composer"
  | "bundler"
  | "go-modules"
  | "cargo";

// ── Database Types ───────────────────────────────────────

export type DatabaseType = "sql" | "nosql";

export type DatabaseId =
  | "postgresql"
  | "mysql"
  | "mariadb"
  | "sqlite"
  | "sql-server"
  | "oracle"
  | "mongodb"
  | "redis"
  | "dynamodb"
  | "cassandra"
  | "cosmos-db";

// ── ORM Identifiers ──────────────────────────────────────

export type ORMId = "typeorm" | "prisma" | "mongoose" | "none";

// ── Extras (Common Dependencies) ─────────────────────────

export type ExtraId =
  | "jwt"
  | "oauth2"
  | "swagger"
  | "scalar"
  | "cors"
  | "health-check"
  | "docker"
  | "logging"
  | "testing"
  | "linting"
  | "kafka"
  | "rabbitmq";

// ── Data Structures ──────────────────────────────────────

export interface Language {
  id: LanguageId;
  displayName: string;
  description: string;
  frameworks: FrameworkId[];
  packageManagers: PackageManagerId[];
  fileExtension: string;
}

export interface Framework {
  id: FrameworkId;
  displayName: string;
  languageId: LanguageId;
  description: string;
  databases: {
    sql: DatabaseId[];
    nosql: DatabaseId[];
  };
  defaultPort: number;
  templateDir: string;
}

export interface PackageManager {
  id: PackageManagerId;
  displayName: string;
  installCommand: string;
  runCommand: string;
  lockFile: string;
  configFile: string;
}

export interface Database {
  id: DatabaseId;
  displayName: string;
  type: DatabaseType;
  defaultPort: number;
  connectionStringTemplate: string;
  dockerImage: string;
}

export interface Extra {
  id: ExtraId;
  displayName: string;
  category: "auth" | "docs" | "infra" | "messaging" | "quality";
  description: string;
}

// ── Naming Conventions ───────────────────────────────────

export interface NamingRule {
  style: string;
  example: string;
}

export interface NamingConventionSet {
  [key: string]: NamingRule;
  variables: NamingRule;
  functions: NamingRule;
  classes: NamingRule;
  interfaces: NamingRule;
  files: NamingRule;
  directories: NamingRule;
  constants: NamingRule;
  dbTables: NamingRule;
}
