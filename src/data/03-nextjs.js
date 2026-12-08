ATLAS.push({
  id: "nextjs", name: "Next.js", hue: "next", asOf: "Next.js 16.3 · App Router",
  blurb: "Next is React's server half plus a cache you have to reason about. The App Router, the caching model (reworked in 15 and again in 16) and security of Server Actions are the three things worth revising hardest.",
  tracks: [["route", "Routing and rendering"], ["data", "Data and caching"], ["perf", "Performance and assets"], ["plat", "Platform: auth, API, deploy"], ["arch", "Architecture and operations"]],
  topics: [
    // ---------- Level 1
    { t: "App Router file conventions", k: "route", l: 1, p: [
      "Folders under `app/` are URL segments. A segment is routable only when it has `page.tsx` or `route.ts`.",
      "`layout.tsx` wraps children and keeps its state across navigation. `template.tsx` remounts instead.",
      "`loading.tsx` is a Suspense fallback; `error.tsx` is an error boundary; `not-found.tsx` handles `notFound()`.",
      "`[id]` dynamic, `[...slug]` catch-all, `[[...slug]]` optional catch-all, `(group)` organises without affecting the URL, `_private` opts out.",
      "Other files in a route folder are not exposed, so colocating components and tests is safe."],
      r: [["Next docs: Project structure", "https://nextjs.org/docs/app/getting-started/project-structure"]] },
    { t: "Server and Client Components in Next", k: "route", l: 1, p: [
      "Everything under `app/` is a Server Component unless a file starts with `'use client'`.",
      "Server: data access, secrets, heavy dependencies, zero client JavaScript. Client: state, effects, event handlers, browser APIs.",
      "Push `'use client'` as far down the tree as you can; pass Server Components through `children`.",
      "Import `server-only` in modules that must never reach the browser."],
      trap: "Adding `'use client'` to a layout or a provider file drags everything it imports into the bundle.",
      r: [["Next docs: Server and Client Components", "https://nextjs.org/docs/app/getting-started/server-and-client-components"]] },
    { t: "Navigation and linking", k: "route", l: 1, p: [
      "`<Link>` does client-side navigation and prefetches routes that enter the viewport (production only).",
      "Hooks come from `next/navigation`: `useRouter`, `usePathname`, `useSearchParams`, `useParams`.",
      "`redirect()`, `permanentRedirect()` and `notFound()` work by throwing; do not wrap them in `try/catch`.",
      "`params` and `searchParams` are promises: `await` them in Server Components, `use()` them in Client Components."],
      trap: "`useSearchParams` without a Suspense boundary opts the whole page out of static rendering.",
      r: [["Next docs: Linking and navigating", "https://nextjs.org/docs/app/getting-started/linking-and-navigating"]] },
    { t: "Fetching data in Server Components", k: "data", l: 1, p: [
      "Make the component `async` and `await` a `fetch`, an ORM call or the database directly.",
      "Start independent requests together with `Promise.all`; sequential `await`s are a waterfall.",
      "Identical `fetch` GET calls in one render pass are deduplicated. Wrap other calls in React `cache()` for the same effect.",
      "Wrap slow parts in `<Suspense>` so the rest of the page streams first."],
      r: [["Next docs: Fetching data", "https://nextjs.org/docs/app/getting-started/fetching-data"]] },
    { t: "Images, fonts, scripts, metadata", k: "perf", l: 1, p: [
      "`next/image` resizes, serves modern formats, lazy-loads and reserves space. Set `sizes`, and mark the LCP image as priority.",
      "`next/font` self-hosts fonts at build time with no layout shift and no request to Google.",
      "`next/script` controls when third-party scripts load.",
      "Metadata: export `metadata` or `generateMetadata`; file conventions cover `opengraph-image`, `sitemap.ts`, `robots.ts`, `icon`."],
      r: [["Next docs: Image optimization", "https://nextjs.org/docs/app/getting-started/images"]] },
    { t: "Route Handlers and environment variables", k: "plat", l: 1, p: [
      "`app/api/x/route.ts` exports `GET`, `POST` and so on, using the web `Request` and `Response`.",
      "`GET` handlers are dynamic by default since Next 15.",
      "Only variables prefixed `NEXT_PUBLIC_` reach the browser, and they are inlined at build time.",
      "Do not call your own Route Handler from a Server Component. Call the function it wraps."],
      r: [["Next docs: Route Handlers", "https://nextjs.org/docs/app/getting-started/route-handlers"]] },
    { t: "Pages Router, for legacy code", k: "arch", l: 1, p: [
      "`pages/` uses `getServerSideProps`, `getStaticProps` and `getStaticPaths`, with `_app` and `_document`.",
      "API routes live in `pages/api` and use Node-style `req`/`res`.",
      "It is still supported and can run beside `app/`, which is how migrations happen route by route.",
      "No Server Components, Server Actions or streaming there."],
      r: [["Next docs: Pages Router", "https://nextjs.org/docs/pages"]] },

    // ---------- Level 2
    { t: "Rendering strategies", k: "route", l: 2, p: [
      "Static: prerendered at build. Dynamic: rendered per request. Streaming: sent in chunks. ISR: static with revalidation. Partial prerendering: static shell with dynamic holes.",
      "A route becomes dynamic when it reads `cookies()`, `headers()`, `searchParams`, calls `connection()`, or does uncached data access.",
      "`generateStaticParams` prerenders dynamic segments at build.",
      "With Cache Components enabled (Next 16) everything is dynamic unless you opt into caching with `'use cache'`."],
      r: [["Next docs: Cache Components", "https://nextjs.org/docs/app/getting-started/cache-components"]] },
    { t: "Layouts, parallel and intercepting routes", k: "route", l: 2, p: [
      "Layouts nest and do not re-render when you navigate between their children.",
      "Parallel routes (`@slot` folders) render several pages in one layout: dashboards, conditional panels.",
      "Every slot needs a `default.tsx`; in Next 16 the build fails without one.",
      "Intercepting routes (`(.)photo`) show a route in the current layout, typically a modal with a shareable URL.",
      "Route groups allow several root layouts."],
      r: [["Next docs: Parallel routes", "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes"]] },
    { t: "Server Actions", k: "data", l: 2, p: [
      "Functions marked `'use server'`, called from a form `action` or an event handler. They run as POST requests.",
      "Forms using them work before hydration.",
      "After a mutation: `updateTag(tag)` for read-your-writes, `revalidateTag(tag, 'max')` for stale-while-revalidate, `revalidatePath`, `refresh()`, or `redirect()`.",
      "Return expected errors as values for `useActionState`; throw only for the unexpected."],
      trap: "They are public endpoints. Check the session, check permission and validate input inside every action.",
      r: [["Next docs: Mutating data", "https://nextjs.org/docs/app/getting-started/mutating-data"]] },
    { t: "Caching model, 15 to 16", k: "data", l: 2, p: [
      "Historic layers: request memoisation, data cache, full route cache, client router cache.",
      "Next 15 stopped caching `fetch`, `GET` handlers and client navigations by default.",
      "Next 16 Cache Components: put `'use cache'` on a file, component or function; the compiler derives the cache key from arguments and closed-over values.",
      "Set lifetime with `cacheLife('hours')` and tag entries with `cacheTag('products')`.",
      "Without Cache Components you still use `fetch(url, { next: { revalidate, tags } })` and `unstable_cache`."],
      trap: "Know which model the project is on before answering a caching question. The defaults flipped twice.",
      r: [["Next docs: Caching and revalidating", "https://nextjs.org/docs/app/getting-started/caching-and-revalidating"], ["Next docs: use cache", "https://nextjs.org/docs/app/api-reference/directives/use-cache"]] },
    { t: "Bundles and code splitting", k: "perf", l: 2, p: [
      "Routes are split automatically; shared code goes into common chunks.",
      "Load heavy client-only widgets with `next/dynamic`. `ssr: false` is allowed only inside Client Components.",
      "`optimizePackageImports` fixes large icon and utility libraries that ship barrel files.",
      "Inspect output with the bundle analyzer before and after each dependency you add."],
      r: [["Next docs: Lazy loading", "https://nextjs.org/docs/app/guides/lazy-loading"]] },
    { t: "Authentication patterns", k: "plat", l: 2, p: [
      "Keep the session in an `httpOnly`, `Secure`, `SameSite` cookie: a signed token or a database session ID.",
      "Build a data access layer: one server-only module that verifies the session and returns only the fields a view needs.",
      "Check authorisation next to the data, in every Server Action and Route Handler.",
      "Libraries: Auth.js, Better Auth, or a hosted provider such as Clerk or WorkOS."],
      trap: "Do not rely on middleware or proxy alone. CVE-2025-29927 let a crafted header skip middleware entirely.",
      r: [["Next docs: Authentication", "https://nextjs.org/docs/app/guides/authentication"]] },
    { t: "Proxy (formerly middleware)", k: "plat", l: 2, p: [
      "Next 16 renames `middleware.ts` to `proxy.ts` and runs it on the Node.js runtime.",
      "Runs before a request reaches a route: redirects, rewrites, headers, locale detection, A/B bucketing.",
      "Limit it with `matcher`; skip static assets.",
      "Keep it fast. No database queries; at most an optimistic check that a session cookie exists."],
      r: [["Next docs: proxy.ts", "https://nextjs.org/docs/app/api-reference/file-conventions/proxy"]] },
    { t: "Errors and loading states", k: "arch", l: 2, p: [
      "`error.tsx` must be a Client Component; it receives `error` and `reset`.",
      "`global-error.tsx` replaces the root layout when that fails, so it needs its own `<html>` and `<body>`.",
      "An error boundary does not catch errors thrown in the layout of the same segment; put it one level up.",
      "Place Suspense boundaries around each independent slow region and give them skeletons that match the final layout."],
      r: [["Next docs: Error handling", "https://nextjs.org/docs/app/getting-started/error-handling"]] },
    { t: "Testing Next apps", k: "arch", l: 2, p: [
      "Unit-test pure logic and Client Components with Vitest and Testing Library.",
      "Async Server Components are best covered by end-to-end tests in Playwright.",
      "Mock external APIs with MSW; run against a production build in CI, not `next dev`.",
      "Use preview deployments for review of anything involving caching or routing."],
      r: [["Next docs: Testing", "https://nextjs.org/docs/app/guides/testing"]] },

    // ---------- Level 3
    { t: "Streaming and partial prerendering", k: "route", l: 3, p: [
      "The static shell is sent immediately; each Suspense boundary streams in when its data resolves, in one HTTP response.",
      "Once streaming starts the status code is fixed. A late `notFound()` or `redirect()` becomes a client-side action.",
      "With Cache Components, uncached data access outside `<Suspense>` is a build error, which forces you to decide shell versus hole.",
      "`await connection()` explicitly defers a component to request time.",
      "Some proxies and serverless platforms buffer responses and break streaming; test the real path."] },
    { t: "Revalidation design", k: "data", l: 3, p: [
      "Time-based (`cacheLife`, `revalidate`) for content that can be a little stale; on-demand (tags, paths) for content that must update on write.",
      "Design a tag scheme up front: entity (`product:42`), collection (`products`), tenant.",
      "CMS webhook calls a Route Handler that calls `revalidateTag`.",
      "The client router cache is separate: `router.refresh()` or `refresh()` in an action clears it.",
      "Self-hosting on several instances needs a shared cache handler (for example Redis), or instances disagree."] },
    { t: "Database access from Next", k: "data", l: 3, p: [
      "Query in Server Components through one data layer; Prisma and Drizzle are the usual ORMs.",
      "Serverless functions exhaust connection limits. Use a pooler (PgBouncer, provider pooling) or an HTTP driver.",
      "The same query from several components is an N+1 in disguise. Deduplicate with `cache()` or a DataLoader.",
      "`after()` runs work once the response has been sent: logging, analytics, cache warming.",
      "The Edge runtime cannot open raw TCP sockets, so most drivers need Node."] },
    { t: "Core Web Vitals in Next", k: "perf", l: 3, p: [
      "LCP: priority image with correct `sizes`, fonts through `next/font`, static shell from partial prerendering.",
      "INP: fewer and smaller Client Components, transitions for heavy updates, `reactCompiler: true`.",
      "CLS: dimensions on media, skeletons sized like the final content.",
      "Tune prefetching on link-heavy pages (`prefetch={false}` or prefetch on hover).",
      "Report field data with `useReportWebVitals`; lab scores miss real devices."],
      r: [["Next docs: Package bundling", "https://nextjs.org/docs/app/guides/package-bundling"]] },
    { t: "Internationalisation, SEO, content", k: "plat", l: 3, p: [
      "Locale as a `[locale]` segment, negotiated in proxy; `next-intl` handles messages and formatting.",
      "`generateMetadata` with `alternates.languages` produces hreflang; set canonical URLs.",
      "Add JSON-LD structured data in a script tag from a Server Component.",
      "Draft Mode shows unpublished CMS content by bypassing the cache per visitor.",
      "`ImageResponse` generates Open Graph images from JSX."],
      r: [["Next docs: Internationalization", "https://nextjs.org/docs/app/guides/internationalization"]] },
    { t: "Runtimes and deployment targets", k: "plat", l: 3, p: [
      "Node.js runtime: full API surface. Edge runtime: web APIs only, fast start, no native modules.",
      "Vercel is zero-config. Elsewhere: `next start`, or Docker with `output: 'standalone'`.",
      "`output: 'export'` gives static files and removes every server feature.",
      "OpenNext adapts builds for AWS and Cloudflare; Next 16 adds an official Build Adapters API.",
      "Self-hosting checklist: persistent shared cache, image optimisation (`sharp`), streaming through your proxy, one build ID across instances."],
      r: [["Next docs: Self-hosting", "https://nextjs.org/docs/app/guides/self-hosting"]] },
    { t: "Security hardening", k: "arch", l: 3, p: [
      "Server Actions compare `Origin` with `Host` to block CSRF. Configure `allowedOrigins` behind a proxy and keep the body size limit low.",
      "Return DTOs from the data layer so you never pass a whole database row to a Client Component.",
      "Set a nonce-based CSP in proxy; add the standard security headers.",
      "Restrict `images.remotePatterns`, or the optimiser becomes an open proxy.",
      "Patch quickly: React2Shell (December 2025) gave remote code execution on unpatched App Router apps."],
      r: [["Next docs: Data security", "https://nextjs.org/docs/app/guides/data-security"], ["Next blog: Security in Server Components and Actions", "https://nextjs.org/blog/security-nextjs-server-components-actions"]] },
    { t: "Observability", k: "arch", l: 3, p: [
      "`instrumentation.ts` exports `register()` for startup hooks and `onRequestError` for server error reporting.",
      "OpenTelemetry spans are built in for rendering, fetches and route handlers; export them with `@vercel/otel` or the OTel SDK.",
      "Turn on `logging.fetches` in development to see cache hits and misses.",
      "The Next DevTools MCP server exposes routes, errors and logs to coding agents."],
      r: [["Next docs: OpenTelemetry", "https://nextjs.org/docs/app/guides/open-telemetry"]] },

    // ---------- Level 4
    { t: "App Router internals", k: "route", l: 4, p: [
      "Each route segment renders to its own chunk of RSC payload, so navigation refetches only the segments that changed.",
      "The client keeps a router cache keyed by segment; shared layouts are fetched once and reused.",
      "Next 16 deduplicates layout prefetches and prefetches incrementally, cancelling when a link leaves the viewport.",
      "The first HTML response carries the payload inline so hydration needs no second request.",
      "The bundler builds separate server, client and edge module graphs plus the manifests linking them."] },
    { t: "Cache architecture", k: "data", l: 4, p: [
      "Classify data first: public and slow-changing, public and fast-changing, per-user, realtime. Each gets a different strategy.",
      "Per-user data must never land in a shared cache. Read it at request time inside Suspense.",
      "After a write the author must see their change (`updateTag`); everyone else can get stale-while-revalidate.",
      "Stack the layers deliberately: CDN, Next cache, database or Redis. Know which one each purge reaches.",
      "Watch cost drivers: function invocations, cache writes, image transformations."],
      r: [["Next blog: Composable caching", "https://nextjs.org/blog/composable-caching"]] },
    { t: "Turbopack and build internals", k: "perf", l: 4, p: [
      "Turbopack (Rust) is the default for `dev` and `build` in Next 16. `--webpack` remains as a fallback.",
      "It caches at function granularity and only recomputes what a change invalidates; the cache persists on disk.",
      "SWC does the transforms, including the React Compiler integration.",
      "In a monorepo, compile internal packages with `transpilePackages` and share a remote build cache.",
      "Typed routes plus `next typegen` catch broken links at compile time."],
      r: [["Next docs: Turbopack", "https://nextjs.org/docs/app/api-reference/turbopack"]] },
    { t: "Multi-tenant, BFF and multi-zone", k: "plat", l: 4, p: [
      "Tenancy by subdomain or custom domain: rewrite in proxy to a `[tenant]` segment and include the tenant in every cache tag.",
      "Next as a backend-for-frontend: aggregate services, exchange tokens server-side, keep secrets off the client.",
      "Multi-Zones split one domain across several Next apps by path, each deployed on its own.",
      "Server Actions for your own UI's mutations; Route Handlers for webhooks and third parties; a separate service (for example NestJS) when the API has other consumers."],
      r: [["Next docs: Multi-zones", "https://nextjs.org/docs/app/guides/multi-zones"]] },
    { t: "Upgrades and migration", k: "arch", l: 4, p: [
      "Run `npx @next/codemod@latest upgrade` first; it handles most mechanical changes.",
      "14 to 15: async request APIs, uncached-by-default `fetch` and handlers, React 19.",
      "15 to 16: `proxy.ts`, `revalidateTag` needs a profile, sync request APIs removed, Turbopack default, `next lint` removed, parallel routes need `default.tsx`.",
      "Move from Pages to App one route at a time behind a flag.",
      "Protect rollouts with skew protection so old clients keep talking to matching server code."],
      r: [["Next docs: Upgrading to 16", "https://nextjs.org/docs/app/guides/upgrading/version-16"]] },
    { t: "When Next is the wrong tool", k: "arch", l: 4, p: [
      "Authenticated dashboard with no SEO needs: Vite plus TanStack Router is simpler and cheaper to host.",
      "Mostly static content: Astro ships less JavaScript.",
      "React Router framework mode and TanStack Start cover SSR with fewer conventions.",
      "Weigh self-hosting effort, cache complexity and team familiarity, not benchmark charts."] }
  ],
  resources: [
    ["Official", [
      ["Next.js docs", "https://nextjs.org/docs", "Start with 'Getting started', then the Guides."],
      ["Learn Next.js", "https://nextjs.org/learn", "Free hands-on course that builds a dashboard."],
      ["Next.js 16 announcement", "https://nextjs.org/blog/next-16", "Cache Components, proxy, Turbopack default."],
      ["Next.js blog", "https://nextjs.org/blog", "Releases and security notices."],
      ["Production checklist", "https://nextjs.org/docs/app/guides/production-checklist", "Run through it before launch."],
      ["Support policy", "https://nextjs.org/support-policy", "Which majors still get fixes."]]],
    ["Understand the model", [
      ["The Two Reacts", "https://overreacted.io/the-two-reacts/", "Why server and client components both exist."],
      ["React for Two Computers", "https://overreacted.io/react-for-two-computers/", "Long-form build-up to Server Components."],
      ["RSC From Scratch", "https://github.com/reactwg/server-components/discussions/5", "Implement the idea yourself in an afternoon."],
      ["Our Journey with Caching", "https://nextjs.org/blog/our-journey-with-caching", "Why the cache model changed."],
      ["Lee Robinson", "https://leerob.com/", "Clear writing on Next patterns."]]],
    ["Ecosystem", [
      ["Auth.js", "https://authjs.dev/", "Open-source authentication."],
      ["next-intl", "https://next-intl.dev/", "Internationalisation for the App Router."],
      ["OpenNext", "https://opennext.js.org/", "Run Next on AWS and Cloudflare."],
      ["Official examples", "https://github.com/vercel/next.js/tree/canary/examples", "Working setups for most integrations."],
      ["Next.js Commerce", "https://github.com/vercel/commerce", "A real App Router codebase to read."]]],
    ["Performance", [
      ["web.dev: Web Vitals", "https://web.dev/articles/vitals", "Definitions and thresholds."],
      ["web.dev: Learn Performance", "https://web.dev/learn/performance", "Loading, rendering and interaction cost explained."]]],
    ["Stay current", [
      ["Next.js releases", "https://github.com/vercel/next.js/releases", "Changelogs per version."],
      ["This Week in React", "https://thisweekinreact.com/", "Covers Next every week."]]]
  ]
});
