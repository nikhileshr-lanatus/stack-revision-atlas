ATLAS.push({
  id: "nodejs", name: "Node.js", hue: "node", asOf: "Node.js 26 LTS",
  blurb: "One JavaScript thread, an event loop and a small thread pool. Nearly every production Node problem is one of three things: something blocked the loop, something ignored backpressure, or something was never cleaned up.",
  tracks: [["rt", "Runtime and event loop"], ["io", "I/O, streams, networking"], ["api", "APIs and data"], ["ops", "Performance and operations"], ["arch", "Architecture and security"]],
  topics: [
    // ---------- Level 1
    { t: "What Node is", k: "rt", l: 1, p: [
      "V8 runs the JavaScript, libuv provides the event loop and async I/O, C++ bindings connect them to a JavaScript standard library.",
      "Your code runs on one thread. I/O is non-blocking, so one process handles many connections.",
      "Strong fit for I/O-bound services; CPU-heavy work on the main thread stalls every request.",
      "Even-numbered releases become LTS. From Node 27 the project ships one major a year, each becoming LTS.",
      "Pin the version per project with `fnm`, `nvm` or Volta and an `engines` field."],
      r: [["Node.js: Introduction", "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs"], ["Node.js release schedule", "https://nodejs.org/en/about/previous-releases"]] },
    { t: "Modules: CommonJS and ESM", k: "rt", l: 1, p: [
      "CommonJS: `require` is synchronous, modules are cached by resolved path, each file is wrapped in a function.",
      "ESM: static `import`, asynchronous loading, strict mode, no `__dirname` (use `import.meta.dirname`).",
      "`\"type\": \"module\"` in package.json makes `.js` files ESM; `.mjs` and `.cjs` force one or the other.",
      "Always import built-ins with the `node:` prefix.",
      "Current Node lets CommonJS `require()` an ES module that has no top-level `await`."],
      r: [["Node.js: ECMAScript modules", "https://nodejs.org/api/esm.html"]] },
    { t: "fs, path and process", k: "io", l: 1, p: [
      "Use `node:fs/promises`. Keep `*Sync` calls to startup scripts and CLIs.",
      "Build paths with `path.join` / `path.resolve`; never concatenate strings.",
      "`process.env`, `process.argv`, `process.cwd()`, exit codes. `util.parseArgs` covers simple CLIs.",
      "`node --env-file=.env app.js` loads environment files without a dependency."],
      r: [["Node.js: File system", "https://nodejs.org/api/fs.html"]] },
    { t: "HTTP server fundamentals", k: "api", l: 1, p: [
      "`http.createServer((req, res) => ...)`: `req` is a readable stream, `res` is a writable one.",
      "Frameworks add routing, parsing and middleware: Express 5, Fastify 5, Hono, NestJS.",
      "Express 5 forwards rejected promises from async handlers to the error middleware.",
      "Set a body size limit and correct status codes from the start."],
      r: [["Node.js: HTTP", "https://nodejs.org/api/http.html"]] },
    { t: "npm and package.json", k: "api", l: 1, p: [
      "`dependencies` ship, `devDependencies` do not, `peerDependencies` are provided by the host project.",
      "Commit the lockfile. `npm ci` installs exactly what it says and fails if it disagrees with package.json.",
      "pnpm uses a content-addressed store and strict resolution, which catches undeclared dependencies.",
      "`node --run script` runs package scripts without starting npm."],
      r: [["npm: package.json", "https://docs.npmjs.com/cli/configuring-npm/package-json"]] },
    { t: "Development workflow", k: "ops", l: 1, p: [
      "`node --watch` restarts on change; `node --inspect` attaches Chrome DevTools or your editor's debugger.",
      "`node --test` is a built-in test runner with mocking, snapshots and coverage.",
      "Node runs `.ts` files directly by stripping types. It does not type-check, and `enum` and `namespace` need a transform flag.",
      "Keep `tsc --noEmit` in CI for the actual checking."],
      r: [["Node.js: Test runner", "https://nodejs.org/api/test.html"], ["Node.js: TypeScript", "https://nodejs.org/api/typescript.html"]] },
    { t: "Error handling basics", k: "arch", l: 1, p: [
      "Operational errors (timeout, bad input, 404) are expected: handle and report them. Programmer errors are bugs: crash and restart.",
      "An unhandled promise rejection terminates the process by default.",
      "After `uncaughtException` the process state is unknown. Log, flush and exit.",
      "Centralise HTTP error mapping in one error handler."],
      r: [["Node.js: Errors", "https://nodejs.org/api/errors.html"]] },

    // ---------- Level 2
    { t: "Event loop phases", k: "rt", l: 2, p: [
      "Phases in order: timers, pending callbacks, poll (I/O), check (`setImmediate`), close callbacks.",
      "After every callback Node drains the `process.nextTick` queue, then the promise microtask queue.",
      "`setTimeout(0)` versus `setImmediate`: order is unpredictable from the main module, but `setImmediate` always wins inside an I/O callback.",
      "Recursive `nextTick` or microtasks starve I/O completely."],
      trap: "In an ES module the top level is itself a promise job, so promise callbacks run before `nextTick` there. In CommonJS it is the other way round.",
      code: `// CommonJS
setTimeout(() => console.log('timeout'));
setImmediate(() => console.log('immediate'));
process.nextTick(() => console.log('nextTick'));
Promise.resolve().then(() => console.log('promise'));
// nextTick, promise, then timeout/immediate in either order`,
      r: [["Node.js: The event loop", "https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick"]] },
    { t: "The libuv thread pool", k: "rt", l: 2, p: [
      "Four threads by default (`UV_THREADPOOL_SIZE`, up to 1024), shared by the whole process.",
      "Uses the pool: file system calls, `dns.lookup`, `crypto` (pbkdf2, scrypt, randomBytes), `zlib`.",
      "Does not use it: network sockets, which go through epoll, kqueue or IOCP.",
      "Four slow hashes or DNS lookups at once and every file read in the process queues behind them."],
      r: [["libuv: Thread pool", "https://docs.libuv.org/en/v1.x/threadpool.html"], ["Node.js: Don't block the event loop", "https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop"]] },
    { t: "Streams and backpressure", k: "io", l: 2, p: [
      "Readable, Writable, Duplex, Transform. Streams process data in chunks with bounded memory.",
      "`write()` returns `false` when the internal buffer passes `highWaterMark`. Stop writing until `'drain'`.",
      "Use `pipeline()` from `node:stream/promises`: it propagates errors and destroys every stream on failure.",
      "Readables are async iterables: `for await (const chunk of stream)`.",
      "Convert to and from web streams with `Readable.toWeb` and `Readable.fromWeb`."],
      trap: "`.pipe()` does not forward errors or clean up. A failed destination leaks the source.",
      r: [["Node.js: Stream", "https://nodejs.org/api/stream.html"], ["Node.js: Backpressuring in streams", "https://nodejs.org/en/learn/modules/backpressuring-in-streams"]] },
    { t: "Buffers and encodings", k: "io", l: 2, p: [
      "`Buffer` is a `Uint8Array` subclass whose memory lives outside the V8 heap.",
      "`Buffer.alloc` zero-fills. `Buffer.allocUnsafe` is faster and may contain old memory.",
      "`subarray` and `slice` share memory with the original.",
      "A multi-byte character can be split across chunks: decode streams with `TextDecoder` in stream mode or `setEncoding`, not `chunk.toString()`."],
      r: [["Node.js: Buffer", "https://nodejs.org/api/buffer.html"]] },
    { t: "EventEmitter", k: "io", l: 2, p: [
      "`emit` calls listeners synchronously, in registration order.",
      "An `'error'` event with no listener throws and can crash the process.",
      "`events.once(emitter, name)` returns a promise; `events.on` returns an async iterator. Both accept an `AbortSignal`.",
      "The warning at more than 10 listeners usually points at a real leak."],
      r: [["Node.js: Events", "https://nodejs.org/api/events.html"]] },
    { t: "REST API design and validation", k: "api", l: 2, p: [
      "Resources as nouns, correct status codes, consistent error bodies (RFC 9457 Problem Details).",
      "GET, PUT and DELETE are idempotent. Make POST safe to retry with an `Idempotency-Key` header.",
      "Cursor pagination stays stable under writes and scales; offset pagination does neither.",
      "Validate every input at the edge with a schema (Zod, TypeBox, Ajv) and generate OpenAPI from it.",
      "Version only for breaking changes; add fields freely."],
      r: [["RFC 9457: Problem Details", "https://www.rfc-editor.org/rfc/rfc9457"]] },
    { t: "Databases from Node", k: "api", l: 2, p: [
      "Use a connection pool and keep it small; the database, not Node, is the limit. Put PgBouncer in front for many instances.",
      "Always parameterise queries. Wrap multi-statement changes in a transaction on one connection.",
      "Query builders and ORMs: Kysely, Drizzle, Prisma, TypeORM, MikroORM. Know the SQL they emit.",
      "N+1 queries are the most common performance bug. Batch or join.",
      "Redis for caching, rate limits, locks and queues. `node:sqlite` is built in for local storage."],
      r: [["node-postgres", "https://node-postgres.com/"]] },
    { t: "Authentication and authorisation", k: "api", l: 2, p: [
      "Server sessions in an `httpOnly`, `Secure`, `SameSite` cookie are the simplest safe default.",
      "JWTs: short-lived access token, rotating refresh token, pinned algorithm, verified `iss`, `aud`, `exp`.",
      "OAuth 2.1 and OpenID Connect with PKCE for third-party login; passkeys (WebAuthn) for passwordless.",
      "Hash passwords with argon2id or scrypt. Compare secrets with `crypto.timingSafeEqual`.",
      "Authorise per resource, not per route: check that this user may touch this record."],
      r: [["OWASP: Authentication cheat sheet", "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html"]] },
    { t: "Logging, config, graceful shutdown", k: "ops", l: 2, p: [
      "Structured JSON logs to stdout (pino). Attach a request ID through `AsyncLocalStorage`.",
      "Read configuration from the environment, validate it at boot, fail fast on anything missing.",
      "On `SIGTERM`: stop accepting connections, finish in-flight requests, close pools and queues, exit; force-exit after a timeout.",
      "Expose separate liveness and readiness endpoints."],
      r: [["pino", "https://getpino.io/"]] },
    { t: "Testing Node services", k: "arch", l: 2, p: [
      "`node:test` with `node:assert`, or Vitest. Both have mocks and fake timers.",
      "Test the HTTP layer in-process (`supertest`, `fastify.inject`) without opening a port.",
      "Run integration tests against a real database in a container (Testcontainers).",
      "Mock outbound HTTP at the network layer (undici `MockAgent`, MSW), not by stubbing your own modules."],
      r: [["JavaScript testing best practices", "https://github.com/goldbergyoni/javascript-testing-best-practices"]] },

    // ---------- Level 3
    { t: "Workers, child processes, cluster", k: "rt", l: 3, p: [
      "`worker_threads` run JavaScript in parallel inside one process, each with its own isolate and event loop. Use a pool (Piscina) for CPU work.",
      "Data is copied by structured clone unless transferred or backed by `SharedArrayBuffer`.",
      "`child_process`: `spawn` streams output, `execFile` buffers it, `fork` adds a message channel to another Node process.",
      "`cluster` shares one port across processes. In containers, run one process per container and let the orchestrator scale."],
      trap: "`exec` runs a shell. Any user input in the command string is command injection. Use `execFile` or `spawn` with an argument array.",
      r: [["Node.js: Worker threads", "https://nodejs.org/api/worker_threads.html"]] },
    { t: "AsyncLocalStorage and diagnostics", k: "rt", l: 3, p: [
      "`AsyncLocalStorage` carries a store through async calls: trace IDs, tenant, current user, without passing parameters.",
      "`diagnostics_channel` is a publish/subscribe bus that libraries use for tracing; OpenTelemetry and undici build on it.",
      "`perf_hooks.monitorEventLoopDelay()` and `performance.eventLoopUtilization()` are the two numbers that show loop health.",
      "Avoid raw `async_hooks`; it is costly and easy to get wrong."],
      r: [["Node.js: Asynchronous context tracking", "https://nodejs.org/api/async_context.html"]] },
    { t: "Networking in depth", k: "io", l: 3, p: [
      "Built-in `fetch` is undici. Share an `Agent` or `Pool` to control connection limits and timeouts.",
      "Server timeouts to set on purpose: `requestTimeout`, `headersTimeout`, `keepAliveTimeout`.",
      "Always put a timeout and an `AbortSignal` on outbound calls.",
      "HTTP/2 multiplexes streams on one connection; WebSocket and SSE cover realtime; gRPC for typed service-to-service calls."],
      trap: "If the load balancer's idle timeout is longer than Node's `keepAliveTimeout` (5 s by default), you get intermittent 502s. Set Node's higher.",
      r: [["undici", "https://undici.nodejs.org/"]] },
    { t: "Queues and background jobs", k: "io", l: 3, p: [
      "BullMQ on Redis for app-level jobs; SQS, RabbitMQ or Kafka between services; Temporal for long-running workflows.",
      "Delivery is at-least-once, so consumers must be idempotent.",
      "Retries with exponential backoff and jitter; a dead-letter queue for what still fails.",
      "Transactional outbox: write the event in the same database transaction as the state change, publish it afterwards.",
      "Scheduled jobs on several instances need a lock or a single scheduler."],
      r: [["BullMQ docs", "https://docs.bullmq.io/"], ["Transactional outbox pattern", "https://microservices.io/patterns/data/transactional-outbox.html"]] },
    { t: "API styles beyond REST", k: "api", l: 3, p: [
      "GraphQL: one flexible endpoint. Needs DataLoader against N+1, depth and complexity limits, persisted queries.",
      "tRPC: end-to-end types for TypeScript clients you control.",
      "gRPC or Connect: protobuf contracts, streaming, good for internal services.",
      "Webhooks: sign payloads, verify signatures on the raw body, reject replays, respond fast and process asynchronously."] },
    { t: "Performance profiling", k: "ops", l: 3, p: [
      "Load-test first (autocannon, k6) and watch event-loop delay alongside latency percentiles.",
      "`node --cpu-prof` or the inspector gives a CPU profile; read it as a flame graph.",
      "Usual suspects: synchronous crypto or compression, `JSON.parse`/`stringify` of huge payloads, catastrophic regex backtracking, N+1 queries, verbose synchronous logging.",
      "Cache with a bounded LRU or Redis, and guard against stampedes on expiry."],
      r: [["Node.js: Profiling", "https://nodejs.org/en/learn/getting-started/profiling"], ["Clinic.js", "https://clinicjs.org/"]] },
    { t: "Memory and leak hunting", k: "ops", l: 3, p: [
      "`process.memoryUsage()`: `rss` is the whole process, `heapUsed` is JavaScript objects, `external` and `arrayBuffers` are Buffers and native memory.",
      "In containers set `--max-old-space-size` to about 75% of the memory limit, or the kernel kills the process before V8 collects.",
      "Take heap snapshots under load (`v8.writeHeapSnapshot`, `--heapsnapshot-near-heap-limit`) and compare them.",
      "Leak sources: module-level maps and arrays, listeners never removed, timers, closures in long-lived objects, streams never consumed."],
      r: [["Node.js: Using heap snapshots", "https://nodejs.org/en/learn/diagnostics/memory/using-heap-snapshot"]] },
    { t: "Security for Node services", k: "arch", l: 3, p: [
      "Injection: SQL, NoSQL operators, shell commands, paths (`../`). Validate and parameterise.",
      "SSRF: allow-list outbound hosts and block private and metadata addresses.",
      "Prototype pollution through unsafe merges; ReDoS through user-supplied or badly written regexes.",
      "Limit request size and rate; set security headers (helmet).",
      "The permission model (`--permission`, `--allow-fs-read`, `--allow-net`) restricts what the process can touch.",
      "Dependencies are your biggest attack surface: lockfile, audit, provenance, no install scripts where possible, a delay before adopting new versions."],
      r: [["Node.js: Security best practices", "https://nodejs.org/en/learn/getting-started/security-best-practices"], ["OWASP: Node.js security", "https://cheatsheetseries.owasp.org/cheatsheets/Nodejs_Security_Cheat_Sheet.html"]] },
    { t: "Application structure", k: "arch", l: 3, p: [
      "Layers: transport (routes), application services, domain, infrastructure (repositories, clients). Dependencies point inward.",
      "Inject dependencies through constructors or a factory so tests can replace them.",
      "Organise by feature, not by technical type.",
      "Define an error taxonomy once: domain errors map to HTTP in one place.",
      "ESM and TypeScript by default; build with `tsc`, SWC or run through type stripping."],
      r: [["Node.js best practices", "https://github.com/goldbergyoni/nodebestpractices"]] },

    // ---------- Level 4
    { t: "V8 and libuv internals", k: "rt", l: 4, p: [
      "Young generation is collected by a fast scavenger; survivors move to the old generation, collected by concurrent mark-sweep-compact.",
      "`--trace-gc` shows pause times; long major collections point at a large, churning old generation.",
      "libuv handles (sockets, timers) keep the loop alive; `unref()` lets the process exit anyway.",
      "Native addons through Node-API are ABI-stable across versions; Rust via napi-rs is the common modern route.",
      "Startup snapshots and single executable applications cut cold-start time and simplify distribution."],
      r: [["libuv: Design overview", "https://docs.libuv.org/en/v1.x/design.html"], ["Node.js: Node-API", "https://nodejs.org/api/n-api.html"]] },
    { t: "Overload and backpressure design", k: "rt", l: 4, p: [
      "Every queue must be bounded. Decide what happens when it fills: block, drop or reject with 503.",
      "Shed load early based on event-loop delay or utilisation, before latency collapses.",
      "Timeouts on every hop, with a deadline that shrinks as the request travels.",
      "Circuit breakers and bulkheads stop one slow dependency from taking the service down.",
      "Scale on event-loop utilisation as well as CPU; one busy thread can look idle on a multi-core average."] },
    { t: "High-throughput data paths", k: "io", l: 4, p: [
      "Stream end to end; never buffer a whole upload, export or proxy body.",
      "Reduce copies and allocations in hot paths: reuse buffers, avoid intermediate strings.",
      "Batch and pipeline: Redis auto-pipelining, multi-row inserts, Kafka batch sends.",
      "Move parsing, compression and hashing to a worker pool.",
      "Pick compression by cost: zstd or brotli for static assets, something lighter or none for dynamic responses behind a CDN."] },
    { t: "Distributed systems patterns", k: "api", l: 4, p: [
      "Exactly-once is at-least-once delivery plus idempotent processing.",
      "Sagas coordinate multi-service changes with compensating actions instead of distributed transactions.",
      "Outbox and inbox tables make messaging consistent with your database.",
      "Distributed locks need fencing tokens; a lock with only a TTL is not safe under pauses.",
      "Evolve schemas compatibly: add optional fields, never reuse or repurpose old ones."],
      r: [["Designing Data-Intensive Applications", "https://dataintensive.net/"]] },
    { t: "Running Node in production", k: "ops", l: 4, p: [
      "Small image, non-root user, production dependencies only.",
      "Start with `node server.js`, not `npm start`, and use an init process so signals arrive.",
      "Kubernetes: readiness fails first on shutdown, then drain; termination grace period longer than your slowest request.",
      "CPU limits throttle a single-threaded process hard; set requests carefully and prefer more replicas.",
      "OpenTelemetry for traces, metrics and logs; define SLOs and alert on burn rate.",
      "Database migrations in expand-then-contract steps so old and new versions run side by side."],
      r: [["Docker and Node.js best practices", "https://github.com/nodejs/docker-node/blob/main/docs/BestPractices.md"], ["OpenTelemetry for JavaScript", "https://opentelemetry.io/docs/languages/js/"]] },
    { t: "Runtime landscape", k: "ops", l: 4, p: [
      "Bun: JavaScriptCore, fast startup, bundler and test runner built in. Deno: web-standard APIs, permissions, TypeScript first.",
      "Edge runtimes (Cloudflare Workers and similar) run V8 isolates with web APIs only and tight CPU limits.",
      "WinterTC standardises the API subset shared by server runtimes; code written to it moves between them.",
      "Serverless: keep bundles small, reuse connections across invocations, measure cold starts.",
      "Reach for Go or Rust when the workload is CPU-bound or memory-critical, not out of fashion."],
      r: [["WinterTC", "https://wintertc.org/"]] },
    { t: "Technical leadership", k: "arch", l: 4, p: [
      "Upgrade policy: move to each LTS within a set window; test on the Current line early.",
      "Dependency governance: an approved list, automated updates, an owner for every critical package.",
      "API lifecycle: versioning rules, deprecation notices with dates, usage telemetry before removal.",
      "Blameless postmortems that end in code or process changes.",
      "Record architecture decisions briefly, with the alternatives you rejected."],
      r: [["The Twelve-Factor App", "https://12factor.net/"]] }
  ],
  resources: [
    ["Official", [
      ["Node.js API docs", "https://nodejs.org/docs/latest/api/", "Authoritative; check the stability index of each API."],
      ["Node.js Learn", "https://nodejs.org/en/learn", "Guides on the event loop, streams, diagnostics, security."],
      ["The event loop, timers and nextTick", "https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick", "Reread before any interview."],
      ["Don't block the event loop", "https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop", "Also covers the worker pool."],
      ["Release schedule", "https://nodejs.org/en/about/previous-releases", "LTS dates and end of life."]]],
    ["Best practices", [
      ["Node.js Best Practices", "https://github.com/goldbergyoni/nodebestpractices", "Large, maintained checklist with reasons."],
      ["JavaScript Testing Best Practices", "https://github.com/goldbergyoni/javascript-testing-best-practices", "Same author, for tests."],
      ["The Twelve-Factor App", "https://12factor.net/", "Config, logs and processes for cloud services."],
      ["OWASP Node.js cheat sheet", "https://cheatsheetseries.owasp.org/cheatsheets/Nodejs_Security_Cheat_Sheet.html", "Security checklist."]]],
    ["Books and depth", [
      ["Node.js Design Patterns", "https://www.nodejsdesignpatterns.com/", "Streams, async patterns, scaling."],
      ["Designing Data-Intensive Applications", "https://dataintensive.net/", "The distributed systems book to own."],
      ["libuv design overview", "https://docs.libuv.org/en/v1.x/design.html", "What the loop actually does."],
      ["Platformatic blog", "https://blog.platformatic.dev/", "Matteo Collina and team on Node performance."]]],
    ["Frameworks and tools", [
      ["Fastify", "https://fastify.dev/docs/latest/", "Fast, schema-driven HTTP framework."],
      ["Express", "https://expressjs.com/", "Still everywhere; know version 5 changes."],
      ["Prisma", "https://www.prisma.io/docs", "Schema-first ORM."],
      ["Drizzle", "https://orm.drizzle.team/", "SQL-shaped TypeScript ORM."],
      ["OpenTelemetry JS", "https://opentelemetry.io/docs/languages/js/", "Tracing and metrics."]]],
    ["Practice and news", [
      ["NodeSchool", "https://nodeschool.io/", "Terminal workshops on streams and async."],
      ["Node Weekly", "https://nodeweekly.com/", "Weekly newsletter."],
      ["Node.js blog", "https://nodejs.org/en/blog", "Releases and security updates."]]]
  ]
});
