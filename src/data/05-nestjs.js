ATLAS.push({
  id: "nestjs", name: "NestJS", hue: "nest", asOf: "NestJS 12",
  blurb: "Nest is a dependency-injection container with a fixed request pipeline on top of Express or Fastify. Know the pipeline order and provider scopes cold; at ten years the questions are about module boundaries, transactions and when the framework's conveniences cost you.",
  tracks: [["core", "DI and modules"], ["req", "Request pipeline"], ["data", "Data and integration"], ["scale", "Microservices and realtime"], ["qual", "Testing, operations, architecture"]],
  topics: [
    // ---------- Level 1
    { t: "Modules, controllers, providers", k: "core", l: 1, p: [
      "A module groups related code: `imports`, `controllers`, `providers`, `exports`.",
      "Providers are private to their module until exported, and singletons by default.",
      "Controllers map requests to handler methods; providers hold the logic.",
      "One feature per module. `nest g resource users` scaffolds the lot."],
      r: [["Nest docs: Modules", "https://docs.nestjs.com/modules"], ["Nest docs: Providers", "https://docs.nestjs.com/providers"]] },
    { t: "Dependency injection basics", k: "core", l: 1, p: [
      "Declare dependencies in the constructor; the container resolves them by token when the app boots.",
      "For classes the token is the class itself, read from TypeScript's emitted decorator metadata.",
      "Use `@Inject(TOKEN)` for anything that is not a class: config objects, connections, interfaces.",
      "`@Optional()` marks a dependency that may be absent."],
      trap: "Interfaces do not exist at runtime, so they cannot be tokens. Use an abstract class or an explicit token." },
    { t: "Controllers and routing", k: "req", l: 1, p: [
      "`@Controller('users')` plus `@Get(':id')`, `@Post()`, and so on.",
      "Extract input with `@Param`, `@Query`, `@Body`, `@Headers`.",
      "Return a value or a promise and Nest serialises it; set status with `@HttpCode`.",
      "Express 5 is the default adapter: wildcards must be named (`*splat`). Fastify is the faster alternative."],
      r: [["Nest docs: Controllers", "https://docs.nestjs.com/controllers"]] },
    { t: "DTOs and ValidationPipe", k: "req", l: 1, p: [
      "A DTO class with `class-validator` decorators describes one request body.",
      "Enable globally: `new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })`.",
      "`whitelist` strips unknown properties, which blocks mass-assignment.",
      "Derive variants with `PartialType`, `PickType`, `OmitType`, `IntersectionType`.",
      "Nest 12 also accepts Standard Schema validators (Zod, Valibot, ArkType) as first-class."],
      r: [["Nest docs: Validation", "https://docs.nestjs.com/techniques/validation"]] },
    { t: "Configuration", k: "data", l: 1, p: [
      "`ConfigModule.forRoot({ isGlobal: true, validate })` loads and validates the environment at boot.",
      "Group settings with `registerAs('database', () => ({...}))` and inject them typed.",
      "Fail fast on missing variables; never read `process.env` deep inside services."],
      r: [["Nest docs: Configuration", "https://docs.nestjs.com/techniques/configuration"]] },
    { t: "Connecting a database", k: "data", l: 1, p: [
      "Official integrations: `@nestjs/typeorm`, `@nestjs/mongoose`, `@nestjs/sequelize`. Prisma, Drizzle and MikroORM plug in as providers.",
      "`forRoot` configures the connection once; `forFeature` registers entities per module.",
      "Inject repositories into services, never into controllers."],
      r: [["Nest docs: Database", "https://docs.nestjs.com/techniques/database"]] },
    { t: "CLI and project layout", k: "qual", l: 1, p: [
      "`nest new`, `nest g module|controller|service|resource`, `nest start --watch`, `nest build`.",
      "`main.ts` bootstraps with `NestFactory.create(AppModule)` and sets global pipes, filters and prefixes.",
      "Monorepo mode splits a workspace into `apps/` and `libs/`.",
      "Nest 12 ships its packages as ES modules; new projects are ESM by default."],
      r: [["Nest docs: CLI", "https://docs.nestjs.com/cli/overview"]] },
    { t: "Built-in exceptions", k: "qual", l: 1, p: [
      "Throw `NotFoundException`, `BadRequestException`, `ForbiddenException` and the rest of the `HttpException` family.",
      "The default filter turns them into a JSON body with `statusCode` and `message`.",
      "Anything else becomes a 500 with the details hidden from the client."],
      r: [["Nest docs: Exception filters", "https://docs.nestjs.com/exception-filters"]] },

    // ---------- Level 2
    { t: "Request lifecycle order", k: "req", l: 2, p: [
      "Middleware, guards, interceptors (before), pipes, handler, interceptors (after), exception filters.",
      "Guards, interceptors and pipes run global first, then controller, then route.",
      "Exception filters resolve the other way: route, then controller, then global.",
      "Guards run after middleware and before pipes, so a guard sees the raw, unvalidated body."],
      code: `request
  -> middleware
  -> guards        (global, controller, route)
  -> interceptors  (before next.handle())
  -> pipes         (validate + transform args)
  -> handler
  -> interceptors  (after, on the response stream)
  -> exception filters (only if something threw)
response`,
      r: [["Nest docs: Request lifecycle", "https://docs.nestjs.com/faq/request-lifecycle"]] },
    { t: "Guards and authorisation", k: "req", l: 2, p: [
      "A guard implements `canActivate(context)` and returns a boolean; `false` becomes a 403.",
      "`ExecutionContext` gives the handler and class, and switches between HTTP, RPC and WebSocket.",
      "Attach metadata with a custom decorator (`@Roles('admin')`, `@Public()`) and read it through `Reflector`.",
      "Register a global auth guard with the `APP_GUARD` token and opt public routes out.",
      "Passport strategies or a small JWT guard for authentication; CASL for attribute-based rules."],
      r: [["Nest docs: Guards", "https://docs.nestjs.com/guards"], ["Nest docs: Authentication", "https://docs.nestjs.com/security/authentication"]] },
    { t: "Interceptors", k: "req", l: 2, p: [
      "An interceptor wraps the handler: code before `next.handle()` runs first, RxJS operators on its result run after.",
      "Uses: logging and timing, response envelopes, caching, timeouts, mapping errors.",
      "Skipping `next.handle()` short-circuits the handler, which is how the cache interceptor works.",
      "`ClassSerializerInterceptor` applies `@Exclude` and `@Expose` on the way out."],
      r: [["Nest docs: Interceptors", "https://docs.nestjs.com/interceptors"]] },
    { t: "Pipes and custom decorators", k: "req", l: 2, p: [
      "Pipes transform or validate a single argument before the handler runs.",
      "Built in: `ParseIntPipe`, `ParseUUIDPipe`, `ParseEnumPipe`, `ParseArrayPipe`, `ParseDatePipe`, `DefaultValuePipe`.",
      "`createParamDecorator` builds `@CurrentUser()` style decorators.",
      "`applyDecorators` bundles several decorators into one."],
      r: [["Nest docs: Pipes", "https://docs.nestjs.com/pipes"], ["Nest docs: Custom decorators", "https://docs.nestjs.com/custom-decorators"]] },
    { t: "Custom exception filters", k: "req", l: 2, p: [
      "`@Catch(DomainError)` plus `catch(exception, host)` maps an error type to a response.",
      "Register through `APP_FILTER` so the filter can inject dependencies; `useGlobalFilters` cannot.",
      "Keep services free of HTTP: throw domain errors and translate them in one filter.",
      "The same filter can answer HTTP, RPC and WebSocket contexts through `host.getType()`."] },
    { t: "Custom providers", k: "core", l: 2, p: [
      "`useClass` swaps an implementation, `useValue` supplies a constant or mock, `useFactory` builds one (async allowed) from injected dependencies, `useExisting` aliases.",
      "Tokens can be classes, strings or symbols. An abstract class works as both type and token.",
      "`APP_GUARD`, `APP_PIPE`, `APP_INTERCEPTOR`, `APP_FILTER` register global enhancers with DI."],
      r: [["Nest docs: Custom providers", "https://docs.nestjs.com/fundamentals/custom-providers"]] },
    { t: "ORM use in practice", k: "data", l: 2, p: [
      "Run transactions through one unit of work: `dataSource.transaction`, a `QueryRunner`, or Prisma's `$transaction`.",
      "Generate and review migrations. `synchronize: true` in production will drop columns.",
      "Load relations on purpose; lazy relations and loops produce N+1 queries.",
      "Size the pool for the database, not for the number of requests."],
      r: [["Nest docs: Prisma recipe", "https://docs.nestjs.com/recipes/prisma"]] },
    { t: "OpenAPI, versioning, serialisation", k: "data", l: 2, p: [
      "`@nestjs/swagger` builds the spec from decorators; its CLI plugin infers most DTO properties.",
      "`app.enableVersioning()` supports URI, header and media-type versions.",
      "Return response DTOs. Returning entities leaks columns and couples the API to the schema."],
      r: [["Nest docs: OpenAPI", "https://docs.nestjs.com/openapi/introduction"]] },
    { t: "Unit and end-to-end tests", k: "qual", l: 2, p: [
      "`Test.createTestingModule({...})` builds a small container; `.overrideProvider(X).useValue(mock)` swaps dependencies.",
      "`useMocker` auto-mocks everything you did not provide.",
      "End-to-end: create the app from the testing module and call it with `supertest`, or `inject` on Fastify.",
      "Override guards in tests instead of forging tokens; use a real database in a container for repositories."],
      r: [["Nest docs: Testing", "https://docs.nestjs.com/fundamentals/testing"]] },

    // ---------- Level 3
    { t: "Injection scopes and circular dependencies", k: "core", l: 3, p: [
      "`DEFAULT` is a singleton, `REQUEST` creates an instance per request, `TRANSIENT` gives each consumer its own.",
      "Request scope bubbles up: every provider that depends on a request-scoped one becomes request-scoped too.",
      "For per-request context prefer `AsyncLocalStorage` (the `nestjs-cls` package) and keep providers singletons.",
      "Durable providers with a `ContextIdStrategy` cache instances per tenant rather than per request.",
      "`ModuleRef` resolves providers dynamically; `LazyModuleLoader` loads modules on demand."],
      trap: "`forwardRef()` hides a design problem. Break the cycle by extracting a third module or by using events.",
      r: [["Nest docs: Injection scopes", "https://docs.nestjs.com/fundamentals/injection-scopes"], ["Nest docs: Circular dependency", "https://docs.nestjs.com/fundamentals/circular-dependency"]] },
    { t: "Dynamic modules", k: "core", l: 3, p: [
      "A static method returns a module definition built from options: `forRoot`, `forRootAsync`, `forFeature`, `register`.",
      "Convention: `forRoot` configures once for the app, `register` configures per importing module, `forFeature` adds to an existing root config.",
      "`ConfigurableModuleBuilder` generates the options token and async variants for you.",
      "Mark a module global only for true infrastructure such as config or logging."],
      r: [["Nest docs: Dynamic modules", "https://docs.nestjs.com/fundamentals/dynamic-modules"]] },
    { t: "Lifecycle hooks and shutdown", k: "core", l: 3, p: [
      "Startup: `onModuleInit`, then `onApplicationBootstrap`.",
      "Shutdown: `onModuleDestroy`, `beforeApplicationShutdown`, `onApplicationShutdown`.",
      "Shutdown hooks only fire after `app.enableShutdownHooks()`.",
      "Since Nest 11 the shutdown hooks run in reverse dependency order, so a service closes before the connection it uses."],
      r: [["Nest docs: Lifecycle events", "https://docs.nestjs.com/fundamentals/lifecycle-events"]] },
    { t: "Caching, queues, scheduling, events", k: "data", l: 3, p: [
      "`@nestjs/cache-manager` uses Keyv stores (memory, Redis) since Nest 11; `CacheInterceptor` caches GET responses.",
      "`@nestjs/bullmq` for background jobs: processors, retries, rate limits, flows.",
      "`@nestjs/schedule` runs cron jobs in every instance. Add a distributed lock or run a single scheduler.",
      "`@nestjs/event-emitter` is in-process only; events are lost if the process dies.",
      "`@nestjs/throttler` needs shared storage to rate-limit across instances."],
      r: [["Nest docs: Queues", "https://docs.nestjs.com/techniques/queues"], ["Nest docs: Caching", "https://docs.nestjs.com/techniques/caching"]] },
    { t: "GraphQL with Nest", k: "data", l: 3, p: [
      "Code-first (decorators generate the schema) or schema-first (SDL generates types).",
      "Apollo or Mercurius as the driver.",
      "Field resolvers cause N+1; batch with DataLoader, created per request.",
      "Guards and interceptors must read the request through `GqlExecutionContext`.",
      "Limit depth and complexity; use federation to split a graph across services."],
      r: [["Nest docs: GraphQL", "https://docs.nestjs.com/graphql/quick-start"]] },
    { t: "Microservice transports", k: "scale", l: 3, p: [
      "Built-in transporters: TCP, Redis, NATS, MQTT, RabbitMQ, Kafka, gRPC.",
      "`@MessagePattern` is request-response; `@EventPattern` is fire-and-forget.",
      "`client.send()` returns a cold Observable: nothing is sent until you subscribe or `firstValueFrom` it. `emit()` publishes an event.",
      "A hybrid app serves HTTP and one or more transports from the same process.",
      "Use RPC exception filters; `HttpException` means nothing on a message bus."],
      r: [["Nest docs: Microservices", "https://docs.nestjs.com/microservices/basics"]] },
    { t: "WebSockets and server-sent events", k: "scale", l: 3, p: [
      "`@WebSocketGateway()` with `@SubscribeMessage('event')`; socket.io or `ws` as adapter.",
      "Guards, pipes and filters work on gateways; throw `WsException`.",
      "Scaling beyond one instance needs a Redis adapter and, for socket.io polling, sticky sessions.",
      "`@Sse()` returns an Observable and is often enough for one-way updates."],
      r: [["Nest docs: Gateways", "https://docs.nestjs.com/websockets/gateways"]] },
    { t: "Performance tuning", k: "qual", l: 3, p: [
      "The Fastify adapter roughly doubles raw throughput over Express.",
      "Avoid request-scoped providers on hot paths.",
      "`class-transformer` and `class-validator` are slow on large payloads; schema validators are faster.",
      "Build with SWC for quick rebuilds; lazy-load rarely used modules in serverless.",
      "Compress and terminate TLS at the proxy, not in the Node process."],
      r: [["Nest docs: Performance (Fastify)", "https://docs.nestjs.com/techniques/performance"]] },
    { t: "Logging and observability", k: "qual", l: 3, p: [
      "Replace the default logger with structured JSON: built-in `ConsoleLogger({ json: true })` or `nestjs-pino`.",
      "Carry request and trace IDs with `AsyncLocalStorage`.",
      "Load OpenTelemetry instrumentation before Nest is imported, or auto-instrumentation misses modules.",
      "Nest 12 adds native observability hooks; check the docs before adding third-party tracing wrappers.",
      "`@nestjs/terminus` provides health checks for readiness and liveness probes."],
      r: [["Nest docs: Logger", "https://docs.nestjs.com/techniques/logger"]] },

    // ---------- Level 4
    { t: "DI container internals", k: "core", l: 4, p: [
      "Boot: a scanner walks the module graph, the container registers providers, the injector instantiates them in dependency order, then lifecycle hooks run.",
      "Constructor types come from `design:paramtypes` metadata emitted by TypeScript; `@Inject` overrides are stored separately.",
      "This depends on legacy `experimentalDecorators` and `emitDecoratorMetadata`, not on standard TC39 decorators.",
      "`DiscoveryService` with `MetadataScanner` lets you find decorated providers and methods and build your own `@Cron`-style features."],
      r: [["Nest docs: Discovery service", "https://docs.nestjs.com/fundamentals/discovery-service"]] },
    { t: "Modular monolith and DDD", k: "core", l: 4, p: [
      "One module per bounded context. Its exports are its public API; nothing else may be imported.",
      "Enforce boundaries with lint rules or workspace tags, not goodwill.",
      "Hexagonal layout: domain and use cases depend on ports (abstract classes); adapters implement them in infrastructure.",
      "Keep the domain layer free of Nest and ORM decorators so it can be tested and moved.",
      "A shared 'common' module that everything imports is a boundary failure."],
      r: [["Domain-driven hexagon", "https://github.com/Sairyss/domain-driven-hexagon"]] },
    { t: "CQRS, events and sagas", k: "data", l: 4, p: [
      "`@nestjs/cqrs` gives command, query and event buses with handlers, plus sagas that turn event streams into commands.",
      "The buses are in-memory. For durability pair them with an outbox and a real broker.",
      "Separate read models pay off when reads and writes have very different shapes or load.",
      "For plain CRUD it is extra ceremony. Say so in design reviews."],
      r: [["Nest docs: CQRS", "https://docs.nestjs.com/recipes/cqrs"]] },
    { t: "Transactions and multi-tenancy", k: "data", l: 4, p: [
      "Propagate a transaction through `AsyncLocalStorage` so repositories join it without passing a manager around.",
      "Cross-module consistency: outbox table plus idempotent handlers, not a shared transaction.",
      "Optimistic locking with a version column for concurrent edits.",
      "Tenancy options: tenant column with row-level security, schema per tenant, database per tenant. Durable providers keep one connection set per tenant."],
      r: [["nestjs-cls", "https://papooch.github.io/nestjs-cls/"]] },
    { t: "Microservice architecture decisions", k: "scale", l: 4, p: [
      "Start with a modular monolith. Split a service out when it needs independent scaling, deployment or ownership.",
      "Synchronous calls (gRPC) couple availability; asynchronous events (Kafka, NATS JetStream) decouple it at the cost of eventual consistency.",
      "Kafka essentials: ordering is per partition, consumer groups rebalance, commit offsets after processing, handlers must be idempotent.",
      "Version contracts (protobuf, schema registry) and propagate trace context across every transport.",
      "Timeouts, retries with budgets and circuit breakers on every remote call."],
      r: [["Nest docs: Kafka", "https://docs.nestjs.com/microservices/kafka"], ["microservices.io patterns", "https://microservices.io/patterns/"]] },
    { t: "Serverless and standalone apps", k: "scale", l: 4, p: [
      "Cache the bootstrapped app between invocations; cold start is mostly module loading.",
      "Bundle, drop unused modules and lazy-load heavy ones.",
      "`NestFactory.createApplicationContext` runs the container without HTTP for workers, CLIs and cron jobs.",
      "Database connections need an external pooler under serverless concurrency."],
      r: [["Nest docs: Serverless", "https://docs.nestjs.com/faq/serverless"]] },
    { t: "Security hardening", k: "qual", l: 4, p: [
      "Global validation with whitelisting; response DTOs or serialisation groups so private fields never leave.",
      "Authorise in the service layer as well, because the same service is reached from HTTP, queues and cron.",
      "helmet, a strict CORS allow-list, throttling with shared storage, CSRF protection for cookie sessions.",
      "Secrets from a manager, not from the repository; audit logs for sensitive actions."],
      r: [["Nest docs: Authorization", "https://docs.nestjs.com/security/authorization"], ["Nest docs: Helmet", "https://docs.nestjs.com/security/helmet"]] },
    { t: "Upgrades and long-lived codebases", k: "qual", l: 4, p: [
      "10 to 11: Express 5 route syntax, Fastify 5, Keyv-based cache, reversed shutdown order.",
      "11 to 12: ESM packages, Standard Schema validation and serialisation, native observability. Read the migration guide first.",
      "Keep every `@nestjs/*` package on the same major.",
      "End-to-end tests over the HTTP surface are what make framework upgrades safe.",
      "Know the alternatives (plain Fastify, Hono, AdonisJS) and what Nest's structure buys a large team."],
      r: [["Nest docs: Migration guide", "https://docs.nestjs.com/migration-guide"]] }
  ],
  resources: [
    ["Official", [
      ["NestJS docs", "https://docs.nestjs.com/", "Overview, Fundamentals and Techniques are the core."],
      ["Request lifecycle", "https://docs.nestjs.com/faq/request-lifecycle", "The single most asked-about page."],
      ["Migration guide", "https://docs.nestjs.com/migration-guide", "Breaking changes for the current major."],
      ["Official samples", "https://github.com/nestjs/nest/tree/master/sample", "Small working apps for most features."],
      ["Official courses", "https://courses.nestjs.com/", "Paid, by the core team."]]],
    ["Deep dives", [
      ["API with NestJS", "https://wanago.io/courses/api-with-nestjs/", "Marcin Wanago's long free series."],
      ["Trilon blog", "https://trilon.io/blog", "Core-team posts on internals and releases."],
      ["Domain-driven hexagon", "https://github.com/Sairyss/domain-driven-hexagon", "DDD and hexagonal architecture in Nest."],
      ["microservices.io", "https://microservices.io/patterns/", "Saga, outbox, API gateway and the rest."]]],
    ["Libraries worth knowing", [
      ["awesome-nestjs", "https://github.com/nestjs/awesome-nestjs", "Curated ecosystem list."],
      ["nestjs-cls", "https://papooch.github.io/nestjs-cls/", "Request context and transactions on AsyncLocalStorage."],
      ["BullMQ", "https://docs.bullmq.io/", "The queue behind `@nestjs/bullmq`."],
      ["TypeORM", "https://typeorm.io/", "Default ORM in most Nest codebases."],
      ["MikroORM", "https://mikro-orm.io/", "Unit-of-work ORM that fits DDD."],
      ["RxJS", "https://rxjs.dev/", "Interceptors and microservice clients return Observables."],
      ["Standard Schema", "https://standardschema.dev/", "The validator interface Nest 12 accepts."]]],
    ["Stay current", [
      ["Nest releases", "https://github.com/nestjs/nest/releases", "Changelog per version."],
      ["Node Weekly", "https://nodeweekly.com/", "Covers Nest alongside Node."]]]
  ]
});
