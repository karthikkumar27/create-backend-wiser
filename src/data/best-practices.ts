import type { LanguageId } from "../types/index.js";

export interface BestPracticeSection {
  title: string;
  items: string[];
}

export const bestPractices: Record<LanguageId, BestPracticeSection[]> = {
  "javascript-typescript": [
    {
      title: "API Design",
      items: [
        "Use RESTful conventions: plural nouns for resources (GET /api/v1/users)",
        "Return consistent response envelopes: { data, meta, errors }",
        "Use cursor-based pagination for large datasets",
        "Version APIs via URL path: /api/v1/, /api/v2/",
        "Validate request bodies with Zod schemas at the controller layer",
      ],
    },
    {
      title: "Performance",
      items: [
        "Enable gzip/brotli compression via middleware",
        "Use connection pooling for database connections (Prisma handles this automatically)",
        "Implement Redis caching for frequently accessed data",
        "Use async/await consistently — avoid callback patterns",
        "Set appropriate HTTP cache headers for GET endpoints",
      ],
    },
    {
      title: "Error Handling",
      items: [
        "Create custom error classes extending Error (e.g., NotFoundError, ValidationError)",
        "Use a centralized error handling middleware as the last middleware",
        "Never expose stack traces in production responses",
        "Log errors with structured context (requestId, userId, endpoint)",
        "Return appropriate HTTP status codes (400 for validation, 404 for not found, 500 for server errors)",
      ],
    },
    {
      title: "Security",
      items: [
        "Use helmet middleware for security headers",
        "Configure CORS with explicit allowed origins (never use * in production)",
        "Rate limit API endpoints (express-rate-limit)",
        "Sanitize and validate all user input",
        "Store secrets in environment variables, never in code",
      ],
    },
  ],
  java: [
    {
      title: "API Design",
      items: [
        "Use @RestController with @RequestMapping for versioned endpoints",
        "Return ResponseEntity with proper HTTP status codes",
        "Use DTO classes for request/response — never expose entity classes directly",
        "Validate inputs with Jakarta Bean Validation (@Valid, @NotNull, @Size)",
        "Document APIs with SpringDoc OpenAPI annotations",
      ],
    },
    {
      title: "Performance",
      items: [
        "Configure HikariCP connection pool sizing: (core_count * 2) + effective_spindle_count",
        "Use @Cacheable with Spring Cache for frequently accessed data",
        "Enable GZIP compression in application.yml",
        "Use pagination with Spring Data Pageable for large result sets",
        "Profile with Spring Boot Actuator + Micrometer metrics",
      ],
    },
    {
      title: "Error Handling",
      items: [
        "Use @ControllerAdvice with @ExceptionHandler for global error handling",
        "Create custom exception hierarchy (BusinessException, ResourceNotFoundException)",
        "Return RFC 7807 Problem Details format for errors",
        "Log errors with SLF4J + structured MDC context",
        "Never catch Exception broadly — handle specific exceptions",
      ],
    },
    {
      title: "Security",
      items: [
        "Use Spring Security with method-level @PreAuthorize annotations",
        "Configure CORS via WebMvcConfigurer",
        "Use BCrypt for password hashing (BCryptPasswordEncoder)",
        "Enable CSRF protection for session-based auth",
        "Externalize secrets with Spring Cloud Config or environment variables",
      ],
    },
  ],
  "python-django": [
    {
      title: "API Design",
      items: [
        "Use ModelViewSet for standard CRUD — only override what you need",
        "Use Serializers for request validation and response formatting",
        "Implement pagination with CursorPagination for large datasets",
        "Version APIs with URL namespacing: urlpatterns under /api/v1/",
        "Use django-filter for query parameter filtering",
      ],
    },
    {
      title: "Performance",
      items: [
        "Use select_related() and prefetch_related() to avoid N+1 queries",
        "Configure database connection pooling with django-db-connection-pool",
        "Use Django's cache framework with Redis backend",
        "Defer heavy operations to Celery background tasks",
        "Use Django Debug Toolbar in development to identify slow queries",
      ],
    },
    {
      title: "Error Handling",
      items: [
        "Use DRF's exception_handler for consistent error responses",
        "Create custom exceptions inheriting from APIException",
        "Return errors in a consistent format: { detail, code, errors }",
        "Log exceptions with structured logging (python-json-logger)",
        "Use Django signals sparingly — prefer explicit method calls",
      ],
    },
    {
      title: "Security",
      items: [
        "Use Django's built-in CSRF protection (enabled by default)",
        "Configure CORS with django-cors-headers",
        "Use Django's ORM exclusively — never write raw SQL unless absolutely necessary",
        "Store secrets with django-environ from .env files",
        "Run python manage.py check --deploy before deploying",
      ],
    },
  ],
  "python-fastapi": [
    {
      title: "API Design",
      items: [
        "Use Pydantic models for request/response validation (automatic OpenAPI docs)",
        "Organize routes with APIRouter — one router per resource",
        "Use dependency injection for shared logic (get_db, get_current_user)",
        "Return Response models explicitly for documented API contracts",
        "Use status codes from fastapi.status for clarity",
      ],
    },
    {
      title: "Performance",
      items: [
        "Use async def for I/O-bound endpoints, def for CPU-bound",
        "Configure SQLAlchemy async sessions with asyncpg for PostgreSQL",
        "Use connection pooling via SQLAlchemy's pool_size and max_overflow",
        "Enable response compression with GZipMiddleware",
        "Use background tasks (BackgroundTasks) for fire-and-forget operations",
      ],
    },
    {
      title: "Error Handling",
      items: [
        "Register custom exception handlers with @app.exception_handler()",
        "Create domain-specific exceptions (UserNotFoundError, InsufficientPermissionError)",
        "Return consistent error format: { detail, code, errors }",
        "Use middleware for request ID injection and structured logging",
        "Never expose internal errors — catch and transform SQLAlchemy exceptions",
      ],
    },
    {
      title: "Security",
      items: [
        "Use OAuth2PasswordBearer with JWT for token-based auth",
        "Validate inputs with Pydantic — it handles type coercion and constraints",
        "Use CORSMiddleware with explicit allowed origins",
        "Hash passwords with passlib (bcrypt scheme)",
        "Use Pydantic Settings for environment variable management",
      ],
    },
  ],
  csharp: [
    {
      title: "API Design",
      items: [
        "Use [ApiController] attribute for automatic model validation",
        "Return ActionResult<T> with proper status codes",
        "Use DTOs — never expose Entity Framework models directly",
        "Version APIs with Microsoft.AspNetCore.Mvc.Versioning",
        "Document with Swashbuckle (Swagger) annotations",
      ],
    },
    {
      title: "Performance",
      items: [
        "Use AsNoTracking() for read-only queries",
        "Configure response caching and output caching middleware",
        "Use IMemoryCache or IDistributedCache for caching",
        "Enable response compression middleware",
        "Use async/await throughout the request pipeline",
      ],
    },
    {
      title: "Error Handling",
      items: [
        "Use global exception handling middleware",
        "Return RFC 7807 Problem Details via ProblemDetails class",
        "Use Result pattern for domain operations",
        "Log with Serilog for structured logging",
        "Never catch generic Exception — handle specific types",
      ],
    },
    {
      title: "Security",
      items: [
        "Use ASP.NET Identity with JWT Bearer authentication",
        "Configure CORS with builder.Services.AddCors()",
        "Use Data Protection API for encryption",
        "Validate with FluentValidation or Data Annotations",
        "Use Secret Manager in development, Azure Key Vault in production",
      ],
    },
  ],
  php: [
    {
      title: "API Design",
      items: [
        "Use API Resource classes for response transformation",
        "Use Form Request classes for input validation",
        "Version routes under /api/v1/ in routes/api.php",
        "Use Eloquent API Resources for consistent response formatting",
        "Document with L5-Swagger (OpenAPI annotations)",
      ],
    },
    {
      title: "Performance",
      items: [
        "Use eager loading (with()) to avoid N+1 queries",
        "Enable route caching (php artisan route:cache) in production",
        "Use Laravel's cache facade with Redis driver",
        "Queue heavy operations with Laravel Queues",
        "Use database indexing and explain queries for optimization",
      ],
    },
    {
      title: "Error Handling",
      items: [
        "Customize exception rendering in app/Exceptions/Handler.php",
        "Create custom exceptions extending HttpException",
        "Return consistent JSON error responses for API routes",
        "Use Laravel's logging channels for structured output",
        "Use try-catch only for recoverable operations",
      ],
    },
    {
      title: "Security",
      items: [
        "Use Laravel Sanctum for API token authentication",
        "Configure CORS in config/cors.php",
        "Use mass assignment protection ($fillable / $guarded)",
        "Validate all input with Form Request classes",
        "Store secrets in .env — never commit to version control",
      ],
    },
  ],
  ruby: [
    {
      title: "API Design",
      items: [
        "Use resources routing for RESTful endpoints",
        "Use ActiveModel Serializers or Jbuilder for response formatting",
        "Version APIs with route namespacing: namespace :api, :v1",
        "Use strong parameters (params.require().permit()) for mass assignment protection",
        "Document with rswag for OpenAPI/Swagger specs",
      ],
    },
    {
      title: "Performance",
      items: [
        "Use includes() for eager loading to prevent N+1 queries",
        "Enable fragment caching and Russian doll caching",
        "Use Rails.cache with Redis store",
        "Offload background jobs to Sidekiq",
        "Use database indexes and explain for query optimization",
      ],
    },
    {
      title: "Error Handling",
      items: [
        "Use rescue_from in ApplicationController for global handling",
        "Create custom error classes inheriting StandardError",
        "Return consistent JSON error responses",
        "Use Rails logger with tagged logging for context",
        "Handle ActiveRecord::RecordNotFound with 404 responses",
      ],
    },
    {
      title: "Security",
      items: [
        "Use has_secure_password with bcrypt for authentication",
        "Configure CORS with rack-cors gem",
        "Use parameterized queries (ActiveRecord handles this by default)",
        "Store secrets with Rails credentials (bin/rails credentials:edit)",
        "Use Brakeman for static security analysis",
      ],
    },
  ],
  go: [
    {
      title: "API Design",
      items: [
        "Group routes with gin.RouterGroup for versioning (/api/v1)",
        "Use struct binding with ShouldBindJSON() for request validation",
        "Return consistent JSON responses with gin.H or custom response structs",
        "Use middleware for cross-cutting concerns (auth, logging, CORS)",
        "Document with swag (swaggo/swag) for auto-generated OpenAPI specs",
      ],
    },
    {
      title: "Performance",
      items: [
        "Use GORM's connection pooling (SetMaxOpenConns, SetMaxIdleConns)",
        "Leverage Go's goroutines for concurrent I/O operations",
        "Use sync.Pool for frequently allocated objects",
        "Enable response compression with gin.DefaultWriter",
        "Profile with pprof for CPU and memory analysis",
      ],
    },
    {
      title: "Error Handling",
      items: [
        "Return errors as values — never panic in HTTP handlers",
        "Create custom error types implementing the error interface",
        "Use middleware for panic recovery (gin.Recovery())",
        "Wrap errors with fmt.Errorf(\"%w\", err) for context",
        "Log errors with zap structured logger",
      ],
    },
    {
      title: "Security",
      items: [
        "Use gin-contrib/cors for CORS configuration",
        "Validate JWT tokens with golang-jwt/jwt",
        "Use parameterized queries (GORM does this by default)",
        "Store secrets in environment variables (godotenv or Viper)",
        "Use crypto/bcrypt for password hashing",
      ],
    },
  ],
  kotlin: [
    {
      title: "API Design",
      items: [
        "Use Ktor routing DSL with route() and get/post/put/delete blocks",
        "Use kotlinx.serialization for request/response handling",
        "Organize routes in separate files and install via Application.module()",
        "Use StatusPages plugin for error responses",
        "Document with Ktor Swagger plugin",
      ],
    },
    {
      title: "Performance",
      items: [
        "Use Exposed ORM with connection pooling (HikariCP)",
        "Leverage Kotlin coroutines for async database operations",
        "Enable response compression with Compression plugin",
        "Use call.respond() with typed responses for type safety",
        "Profile with JVM tools (JFR, VisualVM)",
      ],
    },
    {
      title: "Error Handling",
      items: [
        "Use StatusPages plugin for centralized exception handling",
        "Create sealed class hierarchies for domain errors",
        "Return consistent error format with data classes",
        "Use Kotlin's Result type for operation outcomes",
        "Log with SLF4J + Logback for structured logging",
      ],
    },
    {
      title: "Security",
      items: [
        "Use Ktor Authentication plugin with JWT strategy",
        "Configure CORS with Ktor CORS plugin",
        "Use Exposed for parameterized queries",
        "Hash passwords with BCrypt",
        "Load config from application.conf (HOCON format)",
      ],
    },
  ],
  rust: [
    {
      title: "API Design",
      items: [
        "Use Actix Web extractors (web::Json, web::Path, web::Query) for typed inputs",
        "Organize handlers in separate modules, register with web::resource()",
        "Use serde for request/response serialization",
        "Return impl Responder or HttpResponse for flexible responses",
        "Document with utoipa for auto-generated OpenAPI specs",
      ],
    },
    {
      title: "Performance",
      items: [
        "Use sqlx with connection pooling (PgPool, MySqlPool)",
        "Leverage Rust's zero-cost abstractions and ownership model",
        "Use tokio runtime for async I/O",
        "Enable response compression with actix-web middleware",
        "Profile with cargo flamegraph for performance analysis",
      ],
    },
    {
      title: "Error Handling",
      items: [
        "Use custom error types implementing ResponseError trait",
        "Use thiserror crate for ergonomic error definitions",
        "Use anyhow for application-level error propagation",
        "Return structured error responses with proper HTTP status codes",
        "Use tracing crate for structured logging",
      ],
    },
    {
      title: "Security",
      items: [
        "Use actix-cors for CORS configuration",
        "Validate JWTs with jsonwebtoken crate",
        "Use sqlx compile-time checked queries for SQL injection prevention",
        "Hash passwords with argon2 or bcrypt crates",
        "Load config from environment with dotenvy + config crate",
      ],
    },
  ],
};
