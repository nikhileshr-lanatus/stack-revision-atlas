ATLAS.push({
  id: "javascript", name: "JavaScript", hue: "js", asOf: "ES2026 · TypeScript 7",
  blurb: "The language under everything else here. Revise the execution model and the type system first; most React, Next and Node surprises trace back to closures, the event loop or module resolution.",
  tracks: [["lang", "Language core"], ["async", "Async and event loop"], ["data", "Data, types and memory"], ["mod", "Modules, tooling, TypeScript"], ["arch", "Patterns, performance, security"]],
  topics: [
    // ---------- Level 1
    { t: "Values, types and coercion", k: "lang", l: 1, p: [
      "Seven primitives: `string`, `number`, `bigint`, `boolean`, `undefined`, `symbol`, `null`. Everything else is an object.",
      "`===` never coerces, `==` does. `Object.is` additionally tells `NaN` from `NaN` and `+0` from `-0`.",
      "Falsy values: `false`, `0`, `-0`, `0n`, `''`, `null`, `undefined`, `NaN`. Everything else is truthy, including `[]` and `{}`.",
      "`??` falls back only on `null`/`undefined`; `||` falls back on any falsy value.",
      "`number` is an IEEE-754 double: integers are safe up to 2^53 - 1, then use `BigInt`."],
      trap: "`typeof null` is `'object'`, `NaN !== NaN`, and `0.1 + 0.2 !== 0.3`.",
      r: [["MDN: Equality and sameness", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness"]] },
    { t: "Scope, hoisting and closures", k: "lang", l: 1, p: [
      "`var` is function-scoped and hoisted as `undefined`. `let`/`const` are block-scoped and sit in the temporal dead zone until declared.",
      "Function declarations hoist with their body; function expressions and arrows do not.",
      "A closure is a function plus the lexical environment it was created in. It captures variables by reference, not by value.",
      "`const` freezes the binding, not the value."],
      trap: "`for (var i ...)` shares one `i` across all callbacks; `let` creates a fresh binding per iteration.",
      r: [["MDN: Closures", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures"]] },
    { t: "Functions and `this`", k: "lang", l: 1, p: [
      "`this` is decided at the call site: plain call (`undefined` in strict mode), method call (`obj.fn()`), explicit (`call`/`apply`/`bind`), or `new`.",
      "Arrow functions have no own `this`, `arguments` or `prototype`; they read `this` lexically and cannot be constructors.",
      "Default parameters are evaluated at call time, left to right. Rest `...args` replaces `arguments`."],
      trap: "Passing `obj.method` as a callback drops the receiver. Bind it or wrap it in an arrow.",
      r: [["MDN: this", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this"]] },
    { t: "Promises and async/await", k: "async", l: 1, p: [
      "A promise is pending, then fulfilled or rejected, and settles once.",
      "`.then` returns a new promise; returning a value chains it, throwing rejects it.",
      "An `async` function always returns a promise. `await` unwraps any thenable and resumes in a microtask.",
      "`Promise.all` fails fast, `allSettled` never rejects, `race` takes the first to settle, `any` takes the first to fulfil."],
      trap: "`array.forEach(async ...)` does not wait. Use `for...of` for sequential work or `Promise.all(array.map(...))` for parallel.",
      r: [["MDN: Using promises", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises"]] },
    { t: "Objects and arrays day to day", k: "data", l: 1, p: [
      "Destructuring, spread and rest make shallow copies only.",
      "`?.` short-circuits on `null`/`undefined`. Pair it with `??` for defaults.",
      "`map`, `filter`, `reduce`, `flatMap`, `find`, `some`, `every` do not mutate.",
      "`sort`, `reverse`, `splice` mutate in place. `toSorted`, `toReversed`, `toSpliced`, `with` return copies.",
      "Property order: integer-like keys ascending, then strings in insertion order, then symbols."],
      trap: "`sort()` with no comparator sorts as strings: `[10, 9, 1].sort()` gives `[1, 10, 9]`." },
    { t: "ES modules basics", k: "mod", l: 1, p: [
      "`import`/`export` are static and resolved before execution. Imports are live read-only bindings, not copies.",
      "Modules are strict mode, have their own scope, and evaluate once per URL.",
      "`<script type=\"module\">` is deferred by default.",
      "`import()` is the dynamic form and returns a promise of the namespace object."],
      r: [["MDN: Modules", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules"]] },
    { t: "Errors and debugging basics", k: "arch", l: 1, p: [
      "Throw `Error` objects, never strings, so you keep a stack. Chain context with `new Error(msg, { cause })`.",
      "`finally` always runs, and a `return` inside it overrides the earlier return or throw.",
      "An `async` function turns a throw into a rejection, so `try/catch` only sees it if you `await`.",
      "Use breakpoints, logpoints and `console.table` before reaching for more `console.log`."] },

    // ---------- Level 2
    { t: "Prototypes and classes", k: "lang", l: 2, p: [
      "Property lookup walks the prototype chain until it hits `null`. Writes always land on the object itself.",
      "`class` is syntax over prototypes, plus real additions: `#private` fields, static blocks, `super`.",
      "`instanceof` checks the chain (or `Symbol.hasInstance`), so it fails across realms such as iframes.",
      "Prefer composition. Deep inheritance trees are the usual source of fragile base classes."],
      r: [["MDN: Inheritance and the prototype chain", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain"]] },
    { t: "Iterators and generators", k: "lang", l: 2, p: [
      "Iterable: has `[Symbol.iterator]()`. Iterator: has `next()` returning `{ value, done }`.",
      "Generators are lazy and pausable; `yield*` delegates. They are the easy way to write an iterator.",
      "Iterator helpers (ES2025) are lazy: `.map`, `.filter`, `.take`, `.drop`, `.flatMap`, `.toArray`.",
      "`for await...of` consumes async iterables such as streams and paginated APIs."],
      r: [["MDN: Iterators and generators", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Iterators_and_generators"]] },
    { t: "Event loop: tasks and microtasks", k: "async", l: 2, p: [
      "Run one task, drain the whole microtask queue, then let the browser render. Repeat.",
      "Microtasks: promise reactions, `queueMicrotask`, `MutationObserver`, the code after an `await`.",
      "Tasks: `setTimeout`, I/O, UI events, `MessageChannel`. `requestAnimationFrame` runs just before paint.",
      "A microtask that keeps scheduling microtasks starves rendering and input."],
      code: `console.log(1);
setTimeout(() => console.log(2));
Promise.resolve().then(() => console.log(3));
queueMicrotask(() => console.log(4));
console.log(5);
// 1 5 3 4 2`,
      r: [["Jake Archibald: Tasks, microtasks, queues", "https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/"], ["MDN: Execution model", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model"]] },
    { t: "Cancellation and concurrency control", k: "async", l: 2, p: [
      "`AbortController` is the standard cancel signal for `fetch`, listeners, streams and your own async code.",
      "`AbortSignal.timeout(ms)` and `AbortSignal.any([...])` compose deadlines and user cancels.",
      "Cap parallelism with a small pool; an unbounded `Promise.all` over 10,000 items is a self-inflicted outage.",
      "`Promise.withResolvers()` replaces the deferred pattern."],
      trap: "Stale responses: a slow first request can land after a fast second one. Abort the old request or ignore its result.",
      r: [["MDN: AbortController", "https://developer.mozilla.org/en-US/docs/Web/API/AbortController"]] },
    { t: "Map, Set, WeakMap, WeakRef", k: "data", l: 2, p: [
      "`Map` beats plain objects for dynamic keys: any key type, guaranteed order, `size`, no prototype collisions.",
      "`Set` gained `union`, `intersection`, `difference`, `isSubsetOf` in ES2025.",
      "`WeakMap` keys do not keep objects alive: use it for per-object metadata and caches.",
      "`WeakRef` and `FinalizationRegistry` are non-deterministic. Never put correctness on them.",
      "ES2026 adds `map.getOrInsert(key, value)` and `getOrInsertComputed`."],
      r: [["MDN: Keyed collections", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Keyed_collections"]] },
    { t: "Immutability and copying", k: "data", l: 2, p: [
      "Spread and `Object.assign` copy one level. Nested objects stay shared.",
      "`structuredClone` deep-copies, handles cycles, `Map`, `Set`, `Date`, typed arrays. It drops functions, prototypes and DOM nodes.",
      "`Object.freeze` is shallow and silently ignored in sloppy mode.",
      "`Object.groupBy` and `Map.groupBy` replace most hand-written reduce-to-buckets code."],
      trap: "`JSON.parse(JSON.stringify(x))` loses `undefined`, `Date`, `Map`, `BigInt` and throws on cycles.",
      r: [["MDN: structuredClone", "https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone"]] },
    { t: "TypeScript working fluency", k: "mod", l: 2, p: [
      "Typing is structural: shape matters, names do not.",
      "Prefer `unknown` to `any`; narrow with `typeof`, `in`, `instanceof`, discriminated unions and type predicates.",
      "Generics with constraints: `<T extends { id: string }>`.",
      "Know the utility types cold: `Partial`, `Required`, `Pick`, `Omit`, `Record`, `ReturnType`, `Awaited`, `NoInfer`.",
      "`satisfies` checks a value against a type without widening it; `as const` keeps literals."],
      trap: "Types vanish at runtime. Validate anything crossing a boundary (network, storage, env) with a schema.",
      r: [["TS Handbook: Narrowing", "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"]] },
    { t: "Bundlers and package.json", k: "mod", l: 2, p: [
      "Vite for apps and libraries, Turbopack inside Next, webpack in older codebases. Rust and Go tools (Rolldown, Oxc, SWC, esbuild) do the heavy lifting.",
      "Tree-shaking needs ESM and honest `sideEffects` metadata.",
      "`exports` in package.json defines the public entry points and conditional builds (`import`, `require`, `types`, `browser`).",
      "`^1.2.3` allows minor and patch updates, `~1.2.3` patch only. The lockfile is what actually installs; use `npm ci` in CI."] },
    { t: "Functional building blocks", k: "arch", l: 2, p: [
      "Pure functions and immutable data make code testable and safe to memoize.",
      "Write `debounce` and `throttle` from memory, with correct `this`, arguments and a cancel method.",
      "Memoization trades memory for time; bound the cache or key it with a `WeakMap`.",
      "Composition and currying help in small doses. Readability wins over point-free cleverness."] },

    // ---------- Level 3
    { t: "Proxy, Reflect and metaprogramming", k: "lang", l: 3, p: [
      "`Proxy` intercepts fundamental operations (`get`, `set`, `has`, `deleteProperty`, `ownKeys`, `apply`, `construct`).",
      "Forward with `Reflect.*` and pass `receiver`, or getters and inheritance break.",
      "This is how Vue reactivity, MobX, Valtio and Immer work.",
      "Well-known symbols hook into the language: `iterator`, `asyncIterator`, `toPrimitive`, `hasInstance`, `dispose`.",
      "Property descriptors (`writable`, `enumerable`, `configurable`, accessors) explain most odd object behaviour."],
      trap: "Proxies are slower than plain objects and break private fields (`#x`) and identity checks.",
      r: [["MDN: Proxy", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy"]] },
    { t: "Language additions, ES2022 to ES2026", k: "lang", l: 3, p: [
      "ES2022: top-level `await`, class fields and `#private`, `at()`, `Object.hasOwn`, `Error` `cause`.",
      "ES2023: `findLast`, change-by-copy array methods. ES2024: `Object.groupBy`, `Promise.withResolvers`, resizable `ArrayBuffer`.",
      "ES2025: iterator helpers, `Set` methods, `RegExp.escape`, `Promise.try`, import attributes (`with { type: 'json' }`).",
      "ES2026: `Array.fromAsync`, `Error.isError`, `Math.sumPrecise`, `Uint8Array` base64 and hex, `Iterator.concat`, `Map` `getOrInsert`.",
      "`using` and `await using` (explicit resource management) run cleanup at scope exit; supported in current V8, Node and TypeScript.",
      "Temporal reached Stage 4 in 2026 and is slated for ES2027; engines are already shipping it."],
      r: [["TC39 finished proposals", "https://github.com/tc39/proposals/blob/main/finished-proposals.md"]] },
    { t: "Streams, workers and yielding", k: "async", l: 3, p: [
      "Web Streams (`ReadableStream`, `TransformStream`, `pipeThrough`) handle backpressure for you through `highWaterMark`.",
      "Web Workers run on separate threads. Messages are structured-cloned unless you transfer ownership (`ArrayBuffer`, `MessagePort`, `OffscreenCanvas`).",
      "`SharedArrayBuffer` and `Atomics` need cross-origin isolation headers.",
      "Break up long tasks with `scheduler.yield()` or `scheduler.postTask` so input can run between chunks."],
      r: [["MDN: Streams API", "https://developer.mozilla.org/en-US/docs/Web/API/Streams_API"]] },
    { t: "Memory, GC and leaks", k: "data", l: 3, p: [
      "GC is generational and based on reachability: a cheap scavenger for young objects, mark-sweep-compact for old ones.",
      "Usual leaks: forgotten timers and listeners, closures holding large scopes, detached DOM nodes, unbounded caches, module-level arrays.",
      "Method: three heap snapshots around a repeated action, then compare what survived.",
      "The allocation timeline shows which code path is allocating."],
      trap: "A closure keeps its whole scope alive, not just the variable it uses, if another closure in the same scope references the big object.",
      r: [["MDN: Memory management", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management"], ["Chrome DevTools: Fix memory problems", "https://developer.chrome.com/docs/devtools/memory-problems"]] },
    { t: "Numbers, dates, text and Intl", k: "data", l: 3, p: [
      "`Date` is mutable, has zero-based months and parses inconsistently. Temporal fixes this with `PlainDate`, `ZonedDateTime`, `Instant`, `Duration`.",
      "Strings are UTF-16: `length` counts code units, `for...of` walks code points, `Intl.Segmenter` gives user-visible characters.",
      "`Intl` covers formatting and sorting without a library: `NumberFormat`, `DateTimeFormat`, `RelativeTimeFormat`, `Collator`, `PluralRules`.",
      "Never do money in floats. Use integer minor units or `BigInt`."],
      r: [["MDN: Temporal", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal"]] },
    { t: "Advanced TypeScript", k: "mod", l: 3, p: [
      "Conditional types with `infer`, mapped types with `as` key remapping, template literal types.",
      "Conditional types distribute over unions; wrap in a tuple (`[T] extends [U]`) to switch that off.",
      "`never` plus an exhaustive `switch` turns a forgotten union member into a compile error.",
      "Branded types stop you mixing a `UserId` and an `OrderId` that are both strings.",
      "`isolatedDeclarations` and `erasableSyntaxOnly` keep code compatible with fast per-file tooling and Node's type stripping.",
      "TypeScript 7 is the native (Go) compiler: same language, roughly an order of magnitude faster builds."],
      r: [["TS Handbook: Conditional types", "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html"]] },
    { t: "CommonJS and ESM interop", k: "mod", l: 3, p: [
      "CJS is synchronous and dynamic; ESM is static and can be async. That mismatch causes most interop pain.",
      "Current Node can `require()` an ES module as long as the graph has no top-level `await`.",
      "Dual-package hazard: a library loaded as both CJS and ESM has two copies of its state.",
      "In `exports`, the first matching condition wins, so put `types` first and `default` last.",
      "Use `moduleResolution: 'bundler'` for bundled apps and `'nodenext'` for code Node runs directly."],
      trap: "Barrel files (`index.ts` re-exporting everything) defeat tree-shaking and slow dev servers.",
      r: [["Node.js: Packages", "https://nodejs.org/api/packages.html"]] },
    { t: "Browser performance and Core Web Vitals", k: "arch", l: 3, p: [
      "Good thresholds at the 75th percentile: LCP 2.5 s, INP 200 ms, CLS 0.1.",
      "A long task is anything over 50 ms on the main thread. The Long Animation Frames API tells you which script caused it.",
      "Layout thrashing: interleaved reads and writes of layout properties force synchronous reflow. Batch reads, then writes.",
      "Ship less JavaScript first; then code-split, preload the LCP resource, virtualize long lists, use `content-visibility`."],
      r: [["web.dev: Web Vitals", "https://web.dev/articles/vitals"], ["web.dev: INP", "https://web.dev/articles/inp"]] },
    { t: "Browser security", k: "arch", l: 3, p: [
      "XSS: escape for the output context, avoid `innerHTML`, add a nonce-based CSP and Trusted Types.",
      "CSRF: `SameSite` cookies plus a token or Origin check for state-changing requests.",
      "CORS protects readers in browsers. It is not authentication and does nothing against server-to-server calls.",
      "Prototype pollution enters through unsafe merges of user JSON (`__proto__`, `constructor`).",
      "Check `event.origin` on every `postMessage` handler."],
      r: [["OWASP: XSS prevention", "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html"]] },

    // ---------- Level 4
    { t: "V8 internals", k: "lang", l: 4, p: [
      "Pipeline: Ignition (bytecode interpreter), Sparkplug (baseline), Maglev (mid-tier), TurboFan (optimizing).",
      "Objects with the same properties added in the same order share a hidden class (map). Inline caches key on it.",
      "Call sites are monomorphic, polymorphic (2 to 4 shapes) or megamorphic. Megamorphic sites lose the fast path.",
      "Deoptimization happens when an assumption breaks: a new shape, a type change, an out-of-bounds read.",
      "Arrays track element kinds (small integers, doubles, generic; packed or holey). Transitions only go one way."],
      trap: "`delete obj.x` and adding fields after construction push objects into slow dictionary mode. Initialise every field in the constructor.",
      r: [["Mathias Bynens: Shapes and inline caches", "https://mathiasbynens.be/notes/shapes-ics"], ["V8 blog: Maglev", "https://v8.dev/blog/maglev"]] },
    { t: "Reading the spec and TC39", k: "lang", l: 4, p: [
      "Execution contexts, environment records and realms are the spec's model of scope and globals.",
      "Abstract operations (`ToPrimitive`, `ToNumber`, `OrdinaryGet`) settle any coercion argument.",
      "Proposals move Stage 0, 1, 2, 2.7, 3, 4. Stage 3 means implementers ship it; Stage 4 means it is in the next yearly edition.",
      "Being able to read ECMA-262 ends debates quickly and is a mark of seniority."],
      r: [["ECMA-262", "https://tc39.es/ecma262/"], ["TC39 process", "https://tc39.es/process-document/"]] },
    { t: "Concurrency design", k: "async", l: 4, p: [
      "Structured concurrency: every task has an owner, a deadline and a cancel path. Pass one `AbortSignal` down the tree.",
      "Retries need exponential backoff with jitter, a budget, and idempotent operations.",
      "Backpressure is a design decision: bounded queues, pull-based async iterators, drop or shed load on purpose.",
      "Carry request context implicitly with `AsyncLocalStorage` on the server; the `AsyncContext` proposal brings it to the language.",
      "An unhandled rejection is a bug. Decide per process whether it crashes or reports."] },
    { t: "Binary data and WebAssembly", k: "data", l: 4, p: [
      "`ArrayBuffer` is raw bytes; typed arrays and `DataView` are views. `DataView` lets you choose endianness.",
      "Transfer buffers to workers instead of copying them.",
      "Wasm suits hot numeric loops, codecs and reused C, C++ or Rust libraries. It shares a linear memory with JS.",
      "Crossing the JS and Wasm boundary costs time; batch calls and pass offsets, not objects.",
      "WASI and the component model are what make Wasm useful outside browsers."],
      r: [["MDN: WebAssembly", "https://developer.mozilla.org/en-US/docs/WebAssembly"]] },
    { t: "Monorepos, build pipelines, publishing", k: "mod", l: 4, p: [
      "pnpm workspaces plus a task runner (Turborepo, Nx) give you a cached build graph and affected-only CI.",
      "Publish ESM first with an explicit `exports` map and bundled types. Check with `publint` and `arethetypeswrong`.",
      "Version with changesets; publish from CI with provenance, never from a laptop.",
      "Supply chain: pin with a lockfile, delay brand-new versions, disable install scripts where you can, review new transitive dependencies."] },
    { t: "Frontend architecture at scale", k: "arch", l: 4, p: [
      "Enforce module boundaries with lint rules and ownership, not convention.",
      "Model complex flows as explicit state machines; booleans multiply into impossible states.",
      "Micro-frontends buy team autonomy and cost you bundle duplication, version skew and UX consistency. Use them for organisational reasons only.",
      "Validate at every trust boundary with a schema (Zod, Valibot, any Standard Schema library).",
      "Testing shape: many fast unit and integration tests (Vitest, Testing Library, MSW), a thin layer of Playwright end-to-end tests.",
      "Set performance and bundle budgets in CI and measure real users (RUM), not only lab runs."] }
  ],
  resources: [
    ["Reference", [
      ["MDN JavaScript Guide", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", "The reference to check first."],
      ["ECMA-262 living spec", "https://tc39.es/ecma262/", "The final word on semantics."],
      ["TC39 proposals", "https://github.com/tc39/proposals", "What is coming, by stage."],
      ["TypeScript Handbook", "https://www.typescriptlang.org/docs/handbook/intro.html", "Official and short."]]],
    ["Learn or relearn", [
      ["javascript.info", "https://javascript.info/", "Best free end-to-end course; good for filling gaps."],
      ["Eloquent JavaScript", "https://eloquentjavascript.net/", "Free book with exercises."],
      ["You Don't Know JS Yet", "https://github.com/getify/You-Dont-Know-JS", "Scope, closures, `this`, types in depth."],
      ["Exploring JS", "https://exploringjs.com/", "Axel Rauschmayer's precise, spec-aware books, free to read online."]]],
    ["Deep dives", [
      ["V8 blog", "https://v8.dev/blog", "Engine internals from the team."],
      ["What the heck is the event loop?", "https://www.youtube.com/watch?v=8aGhZQkoFbQ", "Philip Roberts, 26 minutes."],
      ["In the Loop", "https://www.youtube.com/watch?v=cCOL7MC4Pl0", "Jake Archibald on tasks, microtasks and rendering."],
      ["2ality", "https://2ality.com/", "New language features explained early."],
      ["web.dev: Learn Performance", "https://web.dev/learn/performance", "Structured performance course."]]],
    ["TypeScript depth", [
      ["Total TypeScript", "https://www.totaltypescript.com/", "Matt Pocock's tutorials and articles."],
      ["type-challenges", "https://github.com/type-challenges/type-challenges", "Type-level exercises from easy to extreme."],
      ["Effective TypeScript", "https://effectivetypescript.com/", "Book and blog of concrete rules."]]],
    ["Practice", [
      ["GreatFrontEnd", "https://www.greatfrontend.com/", "Interview-style JS, UI and system design questions."],
      ["BFE.dev", "https://bigfrontend.dev/", "Implement `debounce`, `Promise.all`, and friends."],
      ["javascript-questions", "https://github.com/lydiahallie/javascript-questions", "Lydia Hallie's output-prediction quiz."]]],
    ["Stay current", [
      ["JavaScript Weekly", "https://javascriptweekly.com/", "One email a week."],
      ["State of JS", "https://stateofjs.com/", "Yearly survey of what people use."]]]
  ]
});
