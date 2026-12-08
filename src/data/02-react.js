ATLAS.push({
  id: "react", name: "React", hue: "react", asOf: "React 19.3 · Compiler 1.0",
  blurb: "React is a render function plus a scheduler. Levels 1 and 2 are the mental model; levels 3 and 4 are Suspense, Server Components, the compiler and Fiber, which is where senior interviews and production incidents both live.",
  tracks: [["core", "Core model"], ["state", "State and data"], ["render", "Rendering and performance"], ["eco", "Ecosystem and patterns"], ["qual", "Quality and architecture"]],
  topics: [
    // ---------- Level 1
    { t: "JSX and components", k: "core", l: 1, p: [
      "JSX compiles to `jsx(type, props)` calls that return plain element objects. Nothing touches the DOM yet.",
      "A component is a function from props to elements. It must be pure during render: same inputs, same output, no side effects.",
      "Lowercase tags are DOM elements, capitalised tags are components.",
      "Props are read-only. `children` is just a prop."],
      trap: "`{count && <List />}` renders `0` when count is zero. Use `count > 0 &&` or a ternary.",
      r: [["react.dev: Describing the UI", "https://react.dev/learn/describing-the-ui"]] },
    { t: "Lists and keys", k: "core", l: 1, p: [
      "A key identifies an element among its siblings so React can match it across renders.",
      "Keys must be stable and unique among siblings: use an ID from the data.",
      "Changing a key unmounts and remounts the subtree. That is the cleanest way to reset state."],
      trap: "Index keys attach state to positions. Insert or reorder and inputs show the wrong values.",
      r: [["react.dev: Rendering lists", "https://react.dev/learn/rendering-lists"]] },
    { t: "useState and the snapshot model", k: "state", l: 1, p: [
      "Each render sees its own snapshot of state. `setState` schedules a new render; it does not change the current variable.",
      "Use the updater form `setN(n => n + 1)` when the next value depends on the previous one.",
      "Updates are batched automatically, including inside promises and timeouts.",
      "React bails out when the new value is `Object.is`-equal, so never mutate; create a new object or array.",
      "`useState(() => expensive())` runs the initialiser once."],
      r: [["react.dev: State as a snapshot", "https://react.dev/learn/state-as-a-snapshot"]] },
    { t: "Events and controlled inputs", k: "state", l: 1, p: [
      "Pass the handler, do not call it: `onClick={save}`, not `onClick={save()}`.",
      "Controlled input: React state is the source of truth (`value` plus `onChange`). Uncontrolled: the DOM holds it (`defaultValue`, read on submit).",
      "Lift state to the closest common parent when two components need the same value.",
      "In React 19 a `<form action={fn}>` handles submit, pending state and reset for you."] },
    { t: "Render, reconcile, commit", k: "render", l: 1, p: [
      "Trigger (initial render or state change), render (call components), commit (apply DOM changes), then the browser paints.",
      "A component re-renders when its state changes, its parent re-renders, or a context it reads changes.",
      "Re-rendering is not the same as touching the DOM. React only commits the differences.",
      "`StrictMode` double-invokes render and effects in development to surface impurity."],
      r: [["react.dev: Render and commit", "https://react.dev/learn/render-and-commit"]] },
    { t: "Starting a project", k: "eco", l: 1, p: [
      "Vite for a client-only SPA. A framework (Next.js, React Router framework mode, TanStack Start) when you need SSR or Server Components.",
      "Create React App was retired in 2025. Do not start new work on it.",
      "Turn on TypeScript strict mode and `eslint-plugin-react-hooks` from day one.",
      "Install React DevTools; the Components and Profiler tabs answer most questions."],
      r: [["react.dev: Creating a React app", "https://react.dev/learn/creating-a-react-app"]] },
    { t: "Thinking in React", k: "qual", l: 1, p: [
      "Split the UI into a component hierarchy, build a static version, then find the minimal state.",
      "If a value can be computed from props or other state, compute it during render. Do not store it.",
      "Data flows down through props; changes flow up through callbacks."],
      r: [["react.dev: Thinking in React", "https://react.dev/learn/thinking-in-react"]] },

    // ---------- Level 2
    { t: "useEffect done right", k: "core", l: 2, p: [
      "Effects synchronise a component with something outside React: a subscription, a timer, a non-React widget.",
      "List every reactive value the effect reads as a dependency. If that causes too many runs, change the code, not the array.",
      "Cleanup runs before the next run and on unmount.",
      "No effect needed for derived data, for responding to a user event, or for resetting state (use `key`).",
      "`useEffectEvent` reads the latest props and state from inside an effect without making them dependencies.",
      "`useLayoutEffect` runs before paint; use it only to measure layout."],
      trap: "Fetching in an effect without cleanup causes races. Ignore stale responses or abort them, or use a query library.",
      r: [["react.dev: You might not need an effect", "https://react.dev/learn/you-might-not-need-an-effect"], ["react.dev: Synchronizing with effects", "https://react.dev/learn/synchronizing-with-effects"]] },
    { t: "Refs and the DOM", k: "core", l: 2, p: [
      "`useRef` is a mutable box that survives renders and does not trigger one.",
      "Do not read or write `ref.current` during render; do it in handlers and effects.",
      "Since React 19 `ref` is a normal prop on function components, so `forwardRef` is no longer needed.",
      "Ref callbacks can return a cleanup function.",
      "`useImperativeHandle` exposes a narrow imperative API (`focus`, `scrollTo`) instead of the raw node."],
      r: [["react.dev: Manipulating the DOM with refs", "https://react.dev/learn/manipulating-the-dom-with-refs"]] },
    { t: "useReducer and Context", k: "state", l: 2, p: [
      "A reducer centralises state transitions: `(state, action) => newState`. Good when several fields change together.",
      "Context is dependency injection for values many components need: theme, locale, current user.",
      "Every consumer re-renders when the context value changes. Split contexts by update frequency and memoise the value object.",
      "React 19: render `<Ctx value={...}>` directly, and read with `use(Ctx)` inside conditions."],
      trap: "Context is a transport, not a state manager. Putting fast-changing state in one big context re-renders the app.",
      r: [["react.dev: Reducer and context", "https://react.dev/learn/scaling-up-with-reducer-and-context"]] },
    { t: "Server state with TanStack Query", k: "state", l: 2, p: [
      "Server data is a cache you do not own: it needs deduping, background refresh, retries and invalidation.",
      "Query keys identify cache entries; structure them like `['todos', { status }]`.",
      "`staleTime` is how long data counts as fresh. `gcTime` is how long unused data stays in memory.",
      "Mutations invalidate or update the affected keys; add optimistic updates with rollback for snappy UI.",
      "SWR, RTK Query and Apollo solve the same problem."],
      r: [["TanStack Query docs", "https://tanstack.com/query/latest"]] },
    { t: "Memoisation: memo, useMemo, useCallback", k: "render", l: 2, p: [
      "`memo` skips a re-render when props are shallow-equal. `useMemo` and `useCallback` keep references stable so that check can pass.",
      "Measure before adding any of them. Most components are cheap.",
      "Structural fixes come first: move state down, pass `children` through, split components.",
      "The React Compiler memoises automatically at build time, so new code rarely needs manual hooks."],
      trap: "One unstable prop (an inline object, array or function) silently defeats `memo`.",
      r: [["react.dev: memo", "https://react.dev/reference/react/memo"]] },
    { t: "Routing", k: "eco", l: 2, p: [
      "React Router 7: nested routes with loaders and actions; framework mode is what Remix became.",
      "TanStack Router: fully type-safe routes and search params treated as state.",
      "Split code by route with `lazy`.",
      "Put shareable UI state (filters, tabs, pagination) in the URL, not in component state."],
      r: [["React Router docs", "https://reactrouter.com/"]] },
    { t: "Forms and validation", k: "eco", l: 2, p: [
      "React Hook Form keeps inputs uncontrolled for speed; TanStack Form is the type-first alternative.",
      "Validate with one schema (Zod, Valibot) shared by client and server.",
      "React 19 primitives: `useActionState` for result and pending state, `useFormStatus` in child buttons, `useOptimistic` for instant feedback.",
      "Always re-validate on the server and map field errors back."],
      r: [["React Hook Form", "https://react-hook-form.com/"]] },
    { t: "Styling choices", k: "eco", l: 2, p: [
      "CSS Modules and Tailwind have no runtime cost and work with Server Components.",
      "Runtime CSS-in-JS (styled-components, Emotion) costs render time and fights streaming SSR. Prefer zero-runtime options such as vanilla-extract or Panda.",
      "Design tokens as CSS custom properties give you theming without re-rendering.",
      "Headless primitives (Radix, React Aria, Base UI) handle accessibility; you own the styles."] },
    { t: "Testing components", k: "qual", l: 2, p: [
      "React Testing Library: query the way a user would (`getByRole`, `getByLabelText`) and assert on behaviour.",
      "Vitest as runner; `user-event` for realistic interaction; MSW to mock the network at the HTTP layer.",
      "Playwright for end-to-end and for anything involving real layout or navigation.",
      "Snapshot tests of large trees rot quickly. Keep them small or skip them."],
      r: [["Testing Library: React", "https://testing-library.com/docs/react-testing-library/intro/"]] },

    // ---------- Level 3
    { t: "Custom hooks and composition patterns", k: "core", l: 3, p: [
      "A custom hook shares stateful logic, not state: each call gets its own state.",
      "Hooks must run in the same order every render because React stores them as a list on the component's fiber.",
      "Compound components (`<Tabs><Tabs.List/>...`) share state through context.",
      "Offer both controlled and uncontrolled modes in reusable components (`value` or `defaultValue`).",
      "Render props and higher-order components still appear in older code; hooks replaced most uses."],
      r: [["react.dev: Reusing logic with custom hooks", "https://react.dev/learn/reusing-logic-with-custom-hooks"]] },
    { t: "Suspense, transitions and `use`", k: "core", l: 3, p: [
      "`<Suspense>` shows a fallback while a child waits for code or data.",
      "`use(promise)` suspends until it resolves. The promise must be stable (from a cache, a framework or a Server Component), not created during render.",
      "`useTransition` marks an update as non-urgent: React keeps the current UI interactive and gives you `isPending`.",
      "`useDeferredValue` lets a slow subtree lag behind fast input.",
      "Error boundaries catch render errors. They are still class components; most teams use `react-error-boundary`.",
      "`<Activity mode='hidden'>` (19.2) hides a subtree while keeping its state and pre-rendering it at low priority."],
      r: [["react.dev: Suspense", "https://react.dev/reference/react/Suspense"], ["react.dev: useTransition", "https://react.dev/reference/react/useTransition"], ["react.dev: use", "https://react.dev/reference/react/use"]] },
    { t: "Client state libraries", k: "state", l: 3, p: [
      "Zustand: a small store with selectors. Redux Toolkit: conventions and devtools for large teams. Jotai: atoms. XState: explicit state machines.",
      "All of them subscribe through `useSyncExternalStore`, which prevents tearing under concurrent rendering.",
      "Select the smallest slice you need and give selectors stable output.",
      "Order of preference: server cache, then URL, then local state, then a global store."],
      r: [["react.dev: useSyncExternalStore", "https://react.dev/reference/react/useSyncExternalStore"], ["Zustand docs", "https://zustand.docs.pmnd.rs/"]] },
    { t: "Actions and Server Functions", k: "state", l: 3, p: [
      "An Action is an async function run inside a transition: React tracks pending state, errors and form reset.",
      "`useActionState(fn, initial)` returns `[state, action, isPending]`.",
      "`useOptimistic` shows a temporary value and reverts automatically when the transition ends.",
      "`'use server'` turns a function into an RPC the client can call."],
      trap: "Every Server Function is a public HTTP endpoint. Authenticate, authorise and validate arguments inside each one.",
      r: [["react.dev: useActionState", "https://react.dev/reference/react/useActionState"]] },
    { t: "Server Components", k: "render", l: 3, p: [
      "Server Components run only on the server (at build or per request), can be `async`, and add nothing to the client bundle.",
      "`'use client'` marks a boundary: that module and everything it imports ship to the browser.",
      "Props crossing the boundary must be serialisable. Functions cannot cross unless they are Server Functions.",
      "A Client Component can render Server Components passed to it as `children`.",
      "No state, effects or browser APIs in Server Components."],
      trap: "`'use client'` does not mean browser-only. Client Components are still server-rendered to HTML and then hydrated.",
      r: [["react.dev: Server Components", "https://react.dev/reference/rsc/server-components"]] },
    { t: "SSR, streaming and hydration", k: "render", l: 3, p: [
      "`renderToPipeableStream` / `renderToReadableStream` stream HTML and fill Suspense boundaries as data arrives.",
      "Hydration attaches listeners to existing HTML. It is selective: boundaries the user interacts with hydrate first.",
      "Mismatch causes: `Date.now()`, `Math.random()`, `typeof window` branches, locale formatting, invalid HTML nesting, browser extensions.",
      "`useId` gives IDs that match on server and client.",
      "19.2 adds partial pre-rendering: `prerender` a static shell, then `resume` it per request."],
      r: [["react.dev: hydrateRoot", "https://react.dev/reference/react-dom/client/hydrateRoot"], ["React 19.2 release", "https://react.dev/blog/2025/10/01/react-19-2"]] },
    { t: "Profiling and fixing slow UIs", k: "render", l: 3, p: [
      "Record in the React DevTools Profiler with 'why did this render' on. Fix the widest bars first.",
      "React Performance Tracks in Chrome DevTools show scheduler lanes and component work on the main timeline.",
      "Typical fixes: colocate state, split a hot context, virtualise long lists (TanStack Virtual), defer with transitions.",
      "Code-split heavy routes and widgets with `lazy`.",
      "Optimise for INP: keep each interaction's synchronous work short."],
      r: [["react.dev: Profiler", "https://react.dev/reference/react/Profiler"]] },
    { t: "Data-loading patterns", k: "eco", l: 3, p: [
      "Fetch-on-render creates waterfalls. Start requests at the route level and render as data arrives.",
      "Prefetch on hover or intent; hydrate a client cache from server-fetched data.",
      "GraphQL with fragments colocated in components (Relay style) scales well across teams.",
      "tRPC or typed RPC gives end-to-end types without a schema language.",
      "For realtime, push updates into the query cache rather than into component state."] },
    { t: "Accessibility", k: "qual", l: 3, p: [
      "Semantic HTML first; ARIA only when no native element fits.",
      "Manage focus on route changes, dialogs and menus: trap it while open, restore it on close.",
      "Everything must work from the keyboard and have a visible focus state.",
      "Announce async results with `aria-live`. Respect `prefers-reduced-motion`.",
      "Run axe in tests, then check by hand with a screen reader."] },
    { t: "TypeScript with React", k: "qual", l: 3, p: [
      "Extend native props with `ComponentProps<'button'>` instead of retyping them.",
      "Discriminated unions model mutually exclusive props (`{ href }` or `{ onClick }`).",
      "Generic components: `function List<T>(props: { items: T[]; render: (t: T) => ReactNode })`.",
      "`ReactNode` is anything renderable; `ReactElement` is the result of JSX."],
      r: [["react.dev: Using TypeScript", "https://react.dev/learn/typescript"]] },

    // ---------- Level 4
    { t: "Fiber and the scheduler", k: "core", l: 4, p: [
      "A fiber is a unit of work and a node in a linked tree (`child`, `sibling`, `return`).",
      "React keeps two trees, current and work-in-progress, and swaps them at commit.",
      "The render phase is interruptible; the commit phase is synchronous.",
      "Priorities are lanes, a bitmask: sync, input, default, transition, idle.",
      "The scheduler yields to the browser roughly every 5 ms through a `MessageChannel` task.",
      "Reconciliation is O(n) by heuristic: a different type means remount; keys match siblings."],
      r: [["React Fiber architecture notes", "https://github.com/acdlite/react-fiber-architecture"]] },
    { t: "Concurrent rendering semantics", k: "core", l: 4, p: [
      "A render can be paused, restarted or thrown away, which is why render must be pure.",
      "Tearing is two components showing different versions of an external store in one frame. `useSyncExternalStore` prevents it.",
      "Layout effects run synchronously after commit and before paint; passive effects run after paint.",
      "`useInsertionEffect` exists for style libraries to inject CSS before layout effects read it.",
      "Suspense boundaries that are already revealed do not hide again during a transition."] },
    { t: "State architecture", k: "state", l: 4, p: [
      "Keep a single source of truth and derive the rest. Synchronising two copies of state is where bugs come from.",
      "Normalise entity data; reference by ID.",
      "Model multi-step flows as state machines so impossible states cannot be represented.",
      "Optimistic UI needs a rollback path and a rule for conflicts.",
      "Offline and local-first: persist the query cache or adopt a sync engine; sync tabs with `BroadcastChannel`."] },
    { t: "React Compiler and the Rules of React", k: "render", l: 4, p: [
      "The compiler is a build step (Babel or SWC plugin) that memoises values and JSX per reactive scope, finer than hand-written `useMemo`.",
      "It only optimises code that follows the rules: pure components and hooks, immutable props and state, no ref access during render.",
      "The ESLint plugin reports what it had to skip. `'use no memo'` opts a function out.",
      "Adopt by directory or with annotation mode, then remove manual memoisation where the compiler covers it.",
      "It does not fix slow algorithms, huge lists or bad state placement."],
      r: [["react.dev: React Compiler", "https://react.dev/learn/react-compiler"], ["react.dev: Rules of React", "https://react.dev/reference/rules"]] },
    { t: "RSC protocol and security", k: "render", l: 4, p: [
      "The server streams a serialised tree (the Flight format): rendered output plus references to client modules by ID.",
      "The bundler builds the manifests that map those IDs to chunks, which is why RSC needs framework integration.",
      "Server Functions are referenced by ID and invoked over POST; arguments are deserialised on the server.",
      "December 2025's React2Shell bug (CVE-2025-55182) was unauthenticated remote code execution in that deserialisation. Patch RSC packages immediately when advisories land.",
      "Options beyond Next: React Router, Waku, Parcel and Vite integrations."],
      r: [["React security advisory, Dec 2025", "https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components"]] },
    { t: "Frontend platform at scale", k: "eco", l: 4, p: [
      "Design system: tokens, headless primitives, versioned releases, visual regression tests (Storybook plus a snapshot service).",
      "Monorepo with enforced boundaries and code ownership.",
      "Performance budgets in CI: bundle size per route, Lighthouse or lab INP, real-user monitoring in production.",
      "Report errors through the root options `onCaughtError`, `onUncaughtError`, `onRecoverableError`.",
      "Feature flags decouple deploy from release and make migrations incremental."],
      r: [["Storybook", "https://storybook.js.org/"]] },
    { t: "React Native awareness", k: "eco", l: 4, p: [
      "The New Architecture is the default: Fabric renderer, TurboModules, JSI instead of the async bridge.",
      "Expo is the recommended way to start and ship.",
      "Share business logic, hooks and types with web; share UI only where the platforms really match.",
      "Same React model, different host: no DOM, no CSS cascade, Flexbox by default."],
      r: [["React Native: Architecture", "https://reactnative.dev/architecture/landing-page"]] },
    { t: "Leading a React codebase", k: "qual", l: 4, p: [
      "Upgrade continuously with the official codemods; test canaries for big releases.",
      "Encode decisions as lint rules and templates so reviews discuss design, not style.",
      "Review checklist: effect necessity, key stability, client boundary placement, accessibility, loading and error states.",
      "Write short decision records for state, data-fetching and styling choices so they are not re-argued every quarter."] }
  ],
  resources: [
    ["Official", [
      ["react.dev: Learn", "https://react.dev/learn", "The tutorial path; reread 'Escape hatches' before interviews."],
      ["react.dev: Reference", "https://react.dev/reference/react", "Every hook and API with caveats."],
      ["React blog", "https://react.dev/blog", "Release notes and security advisories."],
      ["Rules of React", "https://react.dev/reference/rules", "What the compiler assumes."]]],
    ["Deep dives", [
      ["overreacted.io", "https://overreacted.io/", "Dan Abramov on mental models and Server Components."],
      ["A Complete Guide to useEffect", "https://overreacted.io/a-complete-guide-to-useeffect/", "Long, still the best explanation of closures per render."],
      ["Why React Re-Renders", "https://www.joshwcomeau.com/react/why-react-re-renders/", "Josh Comeau, with interactive diagrams."],
      ["A (Mostly) Complete Guide to React Rendering Behavior", "https://blog.isquaredsoftware.com/2020/05/blogged-answers-a-mostly-complete-guide-to-react-rendering-behavior/", "Mark Erikson's reference post."],
      ["React Internals Deep Dive", "https://jser.dev/series/react-source-code-walkthrough", "JSer walks through the source."],
      ["TkDodo's blog", "https://tkdodo.eu/blog/", "Practical React Query and state design."],
      ["developerway.com", "https://www.developerway.com/", "Nadia Makarevich on re-renders and performance."]]],
    ["Ecosystem docs", [
      ["TanStack Query", "https://tanstack.com/query/latest", "Server-state cache."],
      ["React Router", "https://reactrouter.com/", "Routing and framework mode."],
      ["Redux Toolkit", "https://redux-toolkit.js.org/", "Standard Redux."],
      ["React Aria", "https://react-spectrum.adobe.com/react-aria/", "Accessible headless components."],
      ["Testing Library", "https://testing-library.com/docs/react-testing-library/intro/", "User-centred tests."]]],
    ["Courses", [
      ["Epic React", "https://www.epicreact.dev/", "Kent C. Dodds; workshops through advanced patterns."],
      ["The Joy of React", "https://www.joyofreact.com/", "Josh Comeau; strongest on mental models."]]],
    ["Practice and news", [
      ["GreatFrontEnd: React questions", "https://www.greatfrontend.com/questions/react", "Interview-style exercises."],
      ["This Week in React", "https://thisweekinreact.com/", "Weekly digest."],
      ["React Status", "https://react.statuscode.com/", "Weekly newsletter."]]]
  ]
});
