import type { LanguageId, NamingConventionSet } from "../types/index.js";

export const namingConventions: Record<LanguageId, NamingConventionSet> = {
  "javascript-typescript": {
    variables: { style: "camelCase", example: "userId, orderTotal, isActive" },
    functions: {
      style: "camelCase",
      example: "getUserById(), calculateTotal(), handleRequest()",
    },
    classes: {
      style: "PascalCase",
      example: "UserService, OrderController, AuthMiddleware",
    },
    interfaces: {
      style: "PascalCase (no I prefix)",
      example: "UserPayload, CreateOrderDto, DatabaseConfig",
    },
    files: {
      style: "kebab-case",
      example: "user-service.ts, order.controller.ts, auth.middleware.ts",
    },
    directories: {
      style: "kebab-case",
      example: "src/routes, src/middleware, src/services",
    },
    constants: {
      style: "UPPER_SNAKE_CASE",
      example: "MAX_RETRY_COUNT, API_BASE_URL, DEFAULT_PAGE_SIZE",
    },
    dbTables: {
      style: "snake_case (plural)",
      example: "user_accounts, order_items, auth_tokens",
    },
  },
  java: {
    variables: { style: "camelCase", example: "userId, orderTotal, isActive" },
    functions: {
      style: "camelCase",
      example: "getUserById(), calculateTotal(), handleRequest()",
    },
    classes: {
      style: "PascalCase",
      example: "UserService, OrderController, AuthConfig",
    },
    interfaces: {
      style: "PascalCase",
      example: "UserRepository, OrderService, Authenticatable",
    },
    files: {
      style: "PascalCase (matches class name)",
      example: "UserService.java, OrderController.java",
    },
    directories: {
      style: "lowercase dot-separated packages",
      example: "com.company.project.controller, com.company.project.service",
    },
    constants: {
      style: "UPPER_SNAKE_CASE",
      example: "MAX_RETRY_COUNT, API_BASE_URL, DEFAULT_PAGE_SIZE",
    },
    dbTables: {
      style: "snake_case (plural)",
      example: "user_accounts, order_items, auth_tokens",
    },
  },
  "python-django": {
    variables: {
      style: "snake_case",
      example: "user_id, order_total, is_active",
    },
    functions: {
      style: "snake_case",
      example: "get_user_by_id(), calculate_total(), handle_request()",
    },
    classes: {
      style: "PascalCase",
      example: "UserSerializer, OrderViewSet, AuthBackend",
    },
    interfaces: {
      style: "PascalCase (ABCs)",
      example: "BasePermission, AbstractUser",
    },
    files: {
      style: "snake_case",
      example: "user_views.py, order_serializers.py, auth_backend.py",
    },
    directories: {
      style: "snake_case",
      example: "apps/users, apps/orders, utils",
    },
    constants: {
      style: "UPPER_SNAKE_CASE",
      example: "MAX_RETRY_COUNT, API_BASE_URL, DEFAULT_PAGE_SIZE",
    },
    dbTables: {
      style: "snake_case (plural, auto-prefixed by app)",
      example: "users_profile, orders_order, auth_token",
    },
  },
  "python-fastapi": {
    variables: {
      style: "snake_case",
      example: "user_id, order_total, is_active",
    },
    functions: {
      style: "snake_case",
      example: "get_user_by_id(), calculate_total(), handle_request()",
    },
    classes: {
      style: "PascalCase",
      example: "UserSchema, OrderResponse, DatabaseConfig",
    },
    interfaces: {
      style: "PascalCase (Pydantic models)",
      example: "UserCreate, UserUpdate, TokenPayload",
    },
    files: {
      style: "snake_case",
      example: "user_router.py, order_schema.py, database.py",
    },
    directories: {
      style: "snake_case",
      example: "app/routers, app/models, app/schemas",
    },
    constants: {
      style: "UPPER_SNAKE_CASE",
      example: "MAX_RETRY_COUNT, API_BASE_URL, DEFAULT_PAGE_SIZE",
    },
    dbTables: {
      style: "snake_case (plural)",
      example: "user_accounts, order_items, auth_tokens",
    },
  },
  csharp: {
    variables: { style: "camelCase", example: "userId, orderTotal, isActive" },
    functions: {
      style: "PascalCase",
      example: "GetUserById(), CalculateTotal(), HandleRequest()",
    },
    classes: {
      style: "PascalCase",
      example: "UserService, OrderController, AuthConfig",
    },
    interfaces: {
      style: "PascalCase with I prefix",
      example: "IUserRepository, IOrderService, IAuthProvider",
    },
    files: {
      style: "PascalCase (matches class)",
      example: "UserService.cs, OrderController.cs",
    },
    directories: {
      style: "PascalCase",
      example: "Controllers, Services, Models, Data",
    },
    constants: {
      style: "PascalCase",
      example: "MaxRetryCount, ApiBaseUrl, DefaultPageSize",
    },
    dbTables: {
      style: "PascalCase (plural)",
      example: "UserAccounts, OrderItems, AuthTokens",
    },
  },
  php: {
    variables: {
      style: "camelCase (or snake_case)",
      example: "$userId, $orderTotal, $isActive",
    },
    functions: {
      style: "camelCase",
      example: "getUserById(), calculateTotal(), handleRequest()",
    },
    classes: {
      style: "PascalCase",
      example: "UserController, OrderService, AuthMiddleware",
    },
    interfaces: {
      style: "PascalCase",
      example: "UserRepositoryInterface, Authenticatable",
    },
    files: {
      style: "PascalCase (matches class)",
      example: "UserController.php, OrderService.php",
    },
    directories: {
      style: "PascalCase",
      example: "app/Http/Controllers, app/Models, app/Services",
    },
    constants: {
      style: "UPPER_SNAKE_CASE",
      example: "MAX_RETRY_COUNT, API_BASE_URL, DEFAULT_PAGE_SIZE",
    },
    dbTables: {
      style: "snake_case (plural)",
      example: "user_accounts, order_items, auth_tokens",
    },
  },
  ruby: {
    variables: {
      style: "snake_case",
      example: "user_id, order_total, is_active",
    },
    functions: {
      style: "snake_case",
      example: "get_user_by_id, calculate_total, handle_request",
    },
    classes: {
      style: "PascalCase",
      example: "UserController, OrderService, AuthMiddleware",
    },
    interfaces: {
      style: "PascalCase (modules/concerns)",
      example: "Authenticatable, Searchable",
    },
    files: {
      style: "snake_case",
      example: "user_controller.rb, order_service.rb",
    },
    directories: {
      style: "snake_case",
      example: "app/controllers, app/models, app/services",
    },
    constants: {
      style: "UPPER_SNAKE_CASE",
      example: "MAX_RETRY_COUNT, API_BASE_URL, DEFAULT_PAGE_SIZE",
    },
    dbTables: {
      style: "snake_case (plural)",
      example: "user_accounts, order_items, auth_tokens",
    },
  },
  go: {
    variables: {
      style: "camelCase (unexported), PascalCase (exported)",
      example: "userID, OrderTotal, isActive",
    },
    functions: {
      style: "PascalCase (exported), camelCase (unexported)",
      example: "GetUserByID(), calculateTotal(), HandleRequest()",
    },
    classes: {
      style: "PascalCase (structs)",
      example: "UserHandler, OrderService, DatabaseConfig",
    },
    interfaces: {
      style: "PascalCase with -er suffix",
      example: "Reader, UserStorer, OrderProcessor",
    },
    files: {
      style: "snake_case",
      example: "user_handler.go, order_service.go, database.go",
    },
    directories: {
      style: "lowercase single-word",
      example: "handlers, services, config, models, middleware",
    },
    constants: {
      style: "PascalCase (exported), camelCase (unexported)",
      example: "MaxRetryCount, defaultPageSize",
    },
    dbTables: {
      style: "snake_case (plural)",
      example: "user_accounts, order_items, auth_tokens",
    },
  },
  kotlin: {
    variables: { style: "camelCase", example: "userId, orderTotal, isActive" },
    functions: {
      style: "camelCase",
      example: "getUserById(), calculateTotal(), handleRequest()",
    },
    classes: {
      style: "PascalCase",
      example: "UserRoute, OrderService, DatabaseConfig",
    },
    interfaces: {
      style: "PascalCase",
      example: "UserRepository, OrderProcessor",
    },
    files: {
      style: "PascalCase (matches class)",
      example: "UserRoute.kt, OrderService.kt, DatabaseConfig.kt",
    },
    directories: {
      style: "lowercase dot-separated packages",
      example: "com.company.project.routes, com.company.project.models",
    },
    constants: {
      style: "UPPER_SNAKE_CASE or PascalCase",
      example: "MAX_RETRY_COUNT, DefaultPageSize",
    },
    dbTables: {
      style: "snake_case (plural)",
      example: "user_accounts, order_items, auth_tokens",
    },
  },
  rust: {
    variables: {
      style: "snake_case",
      example: "user_id, order_total, is_active",
    },
    functions: {
      style: "snake_case",
      example: "get_user_by_id(), calculate_total(), handle_request()",
    },
    classes: {
      style: "PascalCase (structs/enums)",
      example: "UserHandler, OrderService, DatabaseConfig",
    },
    interfaces: {
      style: "PascalCase (traits)",
      example: "Repository, Authenticatable, Serializable",
    },
    files: {
      style: "snake_case",
      example: "user_handler.rs, order_service.rs, database.rs",
    },
    directories: {
      style: "snake_case",
      example: "src/handlers, src/models, src/config",
    },
    constants: {
      style: "UPPER_SNAKE_CASE",
      example: "MAX_RETRY_COUNT, API_BASE_URL, DEFAULT_PAGE_SIZE",
    },
    dbTables: {
      style: "snake_case (plural)",
      example: "user_accounts, order_items, auth_tokens",
    },
  },
};
