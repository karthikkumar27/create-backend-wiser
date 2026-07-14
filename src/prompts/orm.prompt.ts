import { select } from "@inquirer/prompts";
import type { FrameworkId, DatabaseId, ORMId } from "../types/index.js";

export async function promptORM(
  frameworkId: FrameworkId,
  databaseId: DatabaseId
): Promise<ORMId> {
  // Only NestJS has ORM selection for now
  if (frameworkId === "nestjs") {
    if (databaseId === "mongodb") {
      return "mongoose"; // Force mongoose for MongoDB in NestJS
    }

    // List of databases Prisma supports
    const prismaSupported = ["postgresql", "mysql", "sqlite", "mariadb", "sql-server", "mongodb"];

    if (prismaSupported.includes(databaseId)) {
      return select({
        message: "Select an ORM:",
        choices: [
          {
            name: "TypeORM",
            value: "typeorm" as ORMId,
            description: "Industry standard for NestJS, based on decorators",
          },
          {
            name: "Prisma",
            value: "prisma" as ORMId,
            description: "Modern ORM with powerful type safety and schema definition",
          },
        ],
      });
    }
    return "typeorm"; // Default for other databases in NestJS
  }

  // Default ORMs for other frameworks if needed
  if (frameworkId === "express") {
    if (databaseId === "mongodb") return "mongoose";
    return "none"; // Express is unopinionated, user might add their own
  }

  return "none";
}
