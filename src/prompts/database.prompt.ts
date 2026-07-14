import { select } from "@inquirer/prompts";
import { frameworks, databases } from "../data/index.js";
import type {
  FrameworkId,
  DatabaseType,
  DatabaseId,
} from "../types/index.js";

export async function promptDatabaseType(): Promise<DatabaseType> {
  return select({
    message: "Database type:",
    choices: [
      {
        name: "SQL",
        value: "sql" as DatabaseType,
        description: "Relational databases (PostgreSQL, MySQL, SQLite, etc.)",
      },
      {
        name: "NoSQL",
        value: "nosql" as DatabaseType,
        description: "Non-relational databases (MongoDB, Redis, DynamoDB, etc.)",
      },
    ],
  });
}

export async function promptDatabase(
  frameworkId: FrameworkId,
  databaseType: DatabaseType
): Promise<DatabaseId> {
  const framework = frameworks.find((fw) => fw.id === frameworkId)!;
  const availableIds = framework.databases[databaseType];
  const available = databases.filter((db) => availableIds.includes(db.id));

  return select({
    message: "Select a database:",
    choices: available.map((db) => ({
      name: db.displayName,
      value: db.id,
      description: db.dockerImage
        ? `Port ${db.defaultPort} | Docker: ${db.dockerImage}`
        : `Embedded (no server needed)`,
    })),
  });
}
