import type { Database } from "../types/index.js";

export const databases: Database[] = [
  {
    id: "postgresql",
    displayName: "PostgreSQL",
    type: "sql",
    defaultPort: 5432,
    connectionStringTemplate:
      "postgresql://{{dbUser}}:{{dbPassword}}@{{dbHost}}:{{dbPort}}/{{dbName}}",
    dockerImage: "postgres:16-alpine",
  },
  {
    id: "mysql",
    displayName: "MySQL",
    type: "sql",
    defaultPort: 3306,
    connectionStringTemplate:
      "mysql://{{dbUser}}:{{dbPassword}}@{{dbHost}}:{{dbPort}}/{{dbName}}",
    dockerImage: "mysql:8.4",
  },
  {
    id: "mariadb",
    displayName: "MariaDB",
    type: "sql",
    defaultPort: 3306,
    connectionStringTemplate:
      "mysql://{{dbUser}}:{{dbPassword}}@{{dbHost}}:{{dbPort}}/{{dbName}}",
    dockerImage: "mariadb:11",
  },
  {
    id: "sqlite",
    displayName: "SQLite",
    type: "sql",
    defaultPort: 0,
    connectionStringTemplate: "file:./{{dbName}}.db",
    dockerImage: "",
  },
  {
    id: "sql-server",
    displayName: "SQL Server",
    type: "sql",
    defaultPort: 1433,
    connectionStringTemplate:
      "Server={{dbHost}},{{dbPort}};Database={{dbName}};User Id={{dbUser}};Password={{dbPassword}};",
    dockerImage: "mcr.microsoft.com/mssql/server:2022-latest",
  },
  {
    id: "oracle",
    displayName: "Oracle Database",
    type: "sql",
    defaultPort: 1521,
    connectionStringTemplate:
      "jdbc:oracle:thin:@{{dbHost}}:{{dbPort}}/{{dbName}}",
    dockerImage: "gvenzl/oracle-xe:21-slim",
  },
  {
    id: "mongodb",
    displayName: "MongoDB",
    type: "nosql",
    defaultPort: 27017,
    connectionStringTemplate:
      "mongodb://{{dbUser}}:{{dbPassword}}@{{dbHost}}:{{dbPort}}/{{dbName}}",
    dockerImage: "mongo:7",
  },
  {
    id: "redis",
    displayName: "Redis",
    type: "nosql",
    defaultPort: 6379,
    connectionStringTemplate: "redis://{{dbHost}}:{{dbPort}}",
    dockerImage: "redis:7-alpine",
  },
  {
    id: "dynamodb",
    displayName: "DynamoDB",
    type: "nosql",
    defaultPort: 8000,
    connectionStringTemplate: "http://{{dbHost}}:{{dbPort}}",
    dockerImage: "amazon/dynamodb-local:latest",
  },
  {
    id: "cassandra",
    displayName: "Cassandra",
    type: "nosql",
    defaultPort: 9042,
    connectionStringTemplate: "{{dbHost}}:{{dbPort}}",
    dockerImage: "cassandra:5",
  },
  {
    id: "cosmos-db",
    displayName: "Cosmos DB",
    type: "nosql",
    defaultPort: 8081,
    connectionStringTemplate:
      "AccountEndpoint=https://{{dbHost}}:{{dbPort}};AccountKey={{dbPassword}};",
    dockerImage: "mcr.microsoft.com/cosmosdb/linux/azure-cosmos-emulator:latest",
  },
];
