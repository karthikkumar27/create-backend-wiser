import type { Extra } from "../types/index.js";

export const extras: Extra[] = [
  {
    id: "jwt",
    displayName: "JWT Authentication",
    category: "auth",
    description: "JSON Web Token based authentication",
  },
  {
    id: "oauth2",
    displayName: "OAuth 2.0",
    category: "auth",
    description: "OAuth 2.0 / OpenID Connect authentication",
  },
  {
    id: "swagger",
    displayName: "Swagger / OpenAPI",
    category: "docs",
    description: "Auto-generated API documentation with Swagger UI",
  },
  {
    id: "scalar",
    displayName: "Scalar",
    category: "docs",
    description: "Modern, interactive API reference for NestJS",
  },
  {
    id: "cors",
    displayName: "CORS",
    category: "infra",
    description: "Cross-Origin Resource Sharing with env-based origin config",
  },
  {
    id: "health-check",
    displayName: "Health Checks",
    category: "infra",
    description: "Readiness & liveness probes with database indicators (@nestjs/terminus)",
  },
  {
    id: "docker",
    displayName: "Docker",
    category: "infra",
    description: "Dockerfile + docker-compose with database service",
  },
  {
    id: "logging",
    displayName: "Structured Logging",
    category: "quality",
    description: "Production-grade logging with structured output",
  },
  {
    id: "testing",
    displayName: "Testing Framework",
    category: "quality",
    description: "Unit + integration testing setup",
  },
  {
    id: "linting",
    displayName: "Linting & Formatting",
    category: "quality",
    description: "Fast linter + formatter with BiomeJS",
  },
  {
    id: "kafka",
    displayName: "Apache Kafka",
    category: "messaging",
    description: "Event streaming with Kafka producer/consumer",
  },
  {
    id: "rabbitmq",
    displayName: "RabbitMQ",
    category: "messaging",
    description: "Message queue with RabbitMQ",
  },
];
