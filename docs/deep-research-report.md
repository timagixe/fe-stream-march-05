# Latest React Features, Best Practices, and Adoption Risks for a 30–45 Minute Team Tech Talk

## Executive summary

React’s “modern” baseline is now firmly **React 18+** (concurrent rendering foundation, automatic batching, transitions, and server streaming with Suspense), with **React 19 (stable Dec 5, 2024)** and **React 19.2 (Oct 1, 2025)** adding a second layer: **Actions + first-class async UI patterns**, **new or expanded server primitives** (Server Components, Server Functions/Actions, `cache()`/`cacheSignal()`, static prerender/resume APIs), **ref as a prop**, and a growing emphasis on **tooling-enforced rules** (ESLint + Compiler). citeturn11search3turn3view2turn4view0turn7view0

The most impactful “what should we change in how we build apps?” themes for an experienced front-end team are:

- **Shift mental models from “Effects orchestrate data-flow” to “render derives UI; Effects sync external systems.”** React’s docs explicitly frame Effects as an “escape hatch” and warn that if you’re not syncing with an external system, you likely don’t need an Effect. citeturn16view2turn16view3turn13search8  
- **Prefer built-in async UX primitives (Transitions + Actions + Suspense) for responsiveness and correctness**, but internalize limitations: transitions can’t control text inputs, and state updates after `await` still require additional `startTransition` wrapping today. citeturn12view1turn12view0  
- **Treat “Server Components / Server Functions” as architecture, not a library switch.** React 19 says RSC behavior is stable, but warns that framework/bundler implementation APIs may break between minor versions; teams should “pin” React or use canary when building an RSC bundler/framework. citeturn3view3turn22view3  
- **Adopt React Compiler deliberately**: it is now positioned as production-ready (Compiler v1.0, Oct 7, 2025) with compiler-powered lint rules integrated into `eslint-plugin-react-hooks` presets; React docs recommend relying on the compiler for memoization in new code while using `useMemo`/`useCallback` for precision when needed. citeturn3view1turn15search5turn15search4  
- **Plan upgrades and tooling together, not separately**: React’s own upgrade guide recommends upgrading to **React 18.3 first** (warnings-only release to surface deprecations) before moving to React 19. citeturn6view2

Deliverable outcomes for a team preparing a speech and an internal adoption plan:

- A **2-stage migration**: (1) React 18.3 “warning cleanup” + tooling, then (2) React 19 upgrade + targeted modernization (Actions, ref-as-prop, improved SSR APIs). citeturn6view2turn7view3turn22view0  
- A **team playbook**: code conventions for Actions/Transitions, safe Effects, memoization posture (Compiler-first), and a CI “barrier” that blocks new deprecated APIs. citeturn4view4turn3view1turn7view4  
- A **risk register**: RSC coupling to frameworks/bundlers, Suspense-enabled data sources limitations, upgrade breakages from removed legacy APIs, and testing approach shifts away from shallow rendering / `react-test-renderer`. citeturn10search0turn7view2turn7view4turn3view3

## Recent React capabilities you should highlight

### Timeline of major additions and why they matter

```mermaid
timeline
  title React feature adoption timeline (team-relevant)
  2022-03-08 : React 18 upgrade guide (new root APIs; server rendering revamp)
  2022-03-29 : React 18 released (automatic batching, transitions, streaming SSR + Suspense)
  2024-04-25 : React 19 upgrade guide published; React 18.3 warnings release recommended first
  2024-10-21 : React Compiler beta release + roadmap (public experimentation)
  2024-12-05 : React 19 stable release (Actions, useOptimistic, useActionState, use(), ref-as-prop, RSC)
  2025-02-14 : Create React App deprecated for new apps
  2025-10-01 : React 19.2 (Activity, useEffectEvent, cacheSignal, partial prerendering, perf tracks)
  2025-10-07 : React Compiler v1.0 (stable; integrated lint rules; incremental adoption guidance)
```

Key dates and inclusions are documented in the React blog posts and upgrade guides. citeturn11search7turn11search3turn6view2turn1search0turn3view2turn10search2turn4view0turn3view1

### React 18 “baseline” features still driving today’s recommended patterns

React 18’s core message: **concurrent rendering is foundational** (opt-in via the “new root” APIs) and enables responsiveness patterns like transitions and streaming SSR with Suspense support. citeturn18search2turn11search3turn11search7turn18search19

- **New root API (`createRoot`, `hydrateRoot`)**: React 18 replaces legacy `render`/`hydrate`; React’s docs mark `render` as deprecated and note that using it in React 18 behaves like React 17. citeturn18search15turn18search0turn7view3  
- **Automatic batching**: React 18 includes “out-of-the-box” batching improvements, explicitly called out as a key upgrade win. citeturn11search3turn18search19  
- **Transitions (`startTransition`, `useTransition`, `useDeferredValue`)**: React 18 introduces `startTransition` and `useDeferredValue` as concurrent features; React’s reference notes transitions are non-blocking and interruptible, but can’t be used to control text inputs. citeturn18search19turn12view1turn21search1  
- **Server streaming + Suspense**: React 18 upgrade guidance revamps server rendering APIs for streaming and Suspense support, deprecating the older Node streaming API. citeturn11search7turn18search2  
- **Hooks added for concurrency ecosystem**: `useId` (SSR-safe unique IDs for accessibility), `useSyncExternalStore` (external store subscriptions designed for concurrent rendering), and `useInsertionEffect` (intended primarily for CSS-in-JS library authors). citeturn21search2turn13search0turn13search1  

### React 19: Actions, async UX primitives, and architecture-level additions

React 19 is positioned around **first-class async user flows**: pending state, optimistic UI, form submission, and error handling “as a model,” not just a pattern. citeturn22view0turn3view2

**Actions and forms-as-actions**

React 19 introduces support for using **async functions in transitions** and formalizes the convention that these are “Actions,” with built-in handling for pending state, optimistic updates, and errors. citeturn22view0turn12view0  
It also enhances the DOM `<form>` so the `action`/`formAction` props can be functions (not just URLs), invoking the Action pattern and resetting uncontrolled fields after submission. citeturn22view0turn9search19

**New hooks & APIs: `useActionState`, `useOptimistic`, `use()`**

- `useActionState` is introduced to handle common Action cases, returning last result and pending state; React notes it was previously named `useFormState` in canary and was renamed/deprecated. citeturn22view0turn9search0  
- `useOptimistic` supports immediate “optimistic state” during async work and reverts automatically when the request finishes/errors in the documented example. citeturn22view1turn21search0  
- React 19 introduces `use()` as an API to read resources during render and suspend until promises resolve. citeturn22view1turn10search17  

**Server Components & Server Functions/Actions**

React 19 brings Server Components features from the canary channel into stable. The Server Components reference describes them as running “ahead of time, before bundling,” in an environment separate from your client app or SSR server. citeturn3view3turn22view3  
React also documents Server Functions (“use server” directive) where frameworks create a server reference and calling it from a client component triggers a request back to the server. citeturn9search10turn10search7  

Crucial caveat for teams: React states that Server Components in React 19 are stable, but bundler/framework implementation APIs do **not** follow semver and may break between React 19.x minors; React recommends pinning or using canary for implementers. citeturn3view3turn22view3

**Ref as a prop and forwardRef deprecation trajectory**

React 19 allows function components to access `ref` as a normal prop, and the `forwardRef` reference says it is no longer necessary and will be deprecated in a future release. citeturn22view2turn9search17turn9search9

### React 19.2: Activity, safer Effects patterns, and server rendering evolution

React 19.2 introduces:

- `<Activity />` for “activities” that can be controlled/prioritized; `hidden` mode unmounts effects and defers updates while allowing pre-rendering without impacting visible performance. citeturn4view0turn23view1  
- `useEffectEvent` to split “event logic” from effect logic, preventing unnecessary re-runs caused by reactive dependencies (and discouraging “just disable the lint rule” approaches). citeturn4view1turn23view2turn13search29  
- `cacheSignal` (RSC-only) to know when a `cache()` lifetime ends (render completed/aborted/failed) and abort cleanup accordingly. citeturn4view2turn10search1  
- Partial pre-rendering (React DOM): `prerender` then `resume` later, supporting CDN shells + later streaming. citeturn4view3turn11search5  
- Dev tooling: React 19.2 adds “Performance Tracks” as custom tracks in Chrome DevTools performance profiles. citeturn4view2turn4view4  
- Ecosystem defaults: `eslint-plugin-react-hooks` v6 changes presets and offers compiler-powered rules opt-in; `useId` prefix changed to `_r_` for compatibility with CSS View Transitions naming and XML rules. citeturn4view4turn4view4turn13search2  

image_group{"layout":"carousel","aspect_ratio":"16:9","query":["React 19.2 Performance Tracks Chrome DevTools screenshot","React Developer Tools Profiler screenshot React","React Compiler v1.0 announcement React blog"],"num_per_query":1}

## Practical best practices for experienced teams

### State management and data flow

React’s “Managing State” guidance emphasizes avoiding redundant state and being intentional about state structure as apps scale. citeturn14search1turn16view1

Core heuristics (React-native patterns first, libraries second):

- **Keep state minimal and derived values computed during render** (avoid redundant or duplicative state). React’s “Choosing the State Structure” explicitly lists principles: group related state, avoid contradictions, avoid redundant/duplicate state, avoid deep nesting. citeturn16view1  
- **Use reducers where update logic is complex or action-driven**; React’s “Scaling Up with Reducer and Context” recommends combining reducer + context to manage complex screens while avoiding prop drilling. citeturn13search3turn14search9  
- **For external stores, prefer `useSyncExternalStore`**. React’s reference positions it as the correct hook to “read and subscribe” to an external store; it requires stable snapshots and supports server rendering via `getServerSnapshot`. citeturn13search0  

**Table: client state libraries (comparative map)**  
(Use this as the “team decision slide”; optimize for clarity, not completeness.)

| Option | What it optimizes for | Where it shines | Key trade-offs / caveats | Sources |
|---|---|---|---|---|
| React built-ins (`useState`, `useReducer`, Context) | Local reasoning, minimal dependencies | Feature-level state, component-driven architecture, reducer+context for “complex screen” state | Context updates re-render consumers; you must manage performance patterns yourself | citeturn16view0turn13search3 |
| Redux Toolkit (RTK) | “Standard way to write Redux”; best practices baked in | Large app predictability, debugging ergonomics, established ecosystem | More structure/ceremony; careful separation of “server state” vs “client state” still needed | citeturn19search4turn19search20turn19search0 |
| Zustand | Small, hooks-first global store | Lightweight shared state; incremental adoption | Shape and discipline are team-driven; still need patterns for async server data | citeturn19search1turn19search5 |
| Jotai | Atomic global state (scales from `useState`) | Fine-grained state; composability; SSR/framework integrations | Requires atom modeling discipline; can become “atom soup” without conventions | citeturn19search2turn19search14 |

### Data fetching strategies: reconcile React primitives with “server state libraries”

React’s Suspense reference is explicit: only **Suspense-enabled data sources** activate Suspense (framework-level integrations like Relay/Next.js, `lazy`, or reading a cached promise with `use`). Suspense does **not** detect data fetched in Effects or event handlers, and “suspense-enabled data fetching without an opinionated framework is not yet supported.” citeturn10search0turn23view1

That means teams should choose one of these “lanes,” rather than mixing them ad hoc.

**Table: data-fetching lanes and when to choose them**

| Lane | Typical tooling | Mental model | Fit | Important caveats | Sources |
|---|---|---|---|---|---|
| Classic imperative fetch-in-effect | `fetch`/Axios + `useEffect` | “Fetch after render; manage loading/error state manually” | Works everywhere; easy to understand | Doesn’t integrate with Suspense; can create waterfalls; easy to overuse Effects despite doc guidance | citeturn10search0turn16view3turn16view2 |
| Server-state library (cache + invalidation) | TanStack Query, RTK Query, SWR | “Server state is its own problem: cache, dedupe, refetch, stale policies” | Most SPAs and CSR-heavy apps; incremental adoption | Still not “Suspense for data” by default unless configured; SSR/hydration requires correct patterns | citeturn19search3turn19search39turn19search32turn20search0turn20search4 |
| GraphQL integrated data layer | Relay, Apollo Client | “Declare data needs; client cache handles orchestration” | GraphQL backends; large apps needing normalized caching | Learning curve; best practices vary; Suspense support depends on library patterns and React guidance maturity | citeturn20search2turn20search10turn20search9turn20search1 |
| Suspense-first / RSC-first | RSC frameworks + `use()`/`cache()` | “Data is a dependency of render; streaming boundaries define UX” | Full-stack React architectures using RSC | Requires framework-level support; underlying bundler APIs may break between minors; many primitives are RSC-only | citeturn22view3turn3view3turn10search17turn10search1turn4view2 |

### Effects, event handling, and async UX

React’s reference frames `useEffect` as a tool to synchronize with external systems and warns that if you’re not doing that, “you probably don’t need an Effect.” It also documents Strict Mode running an extra setup+cleanup cycle in dev. citeturn16view3turn9search20  

React 19.2 extends official guidance by introducing `useEffectEvent` as a way to separate a non-reactive “event” from the reactive effect dependencies, rather than disabling the lint rule. citeturn4view1turn23view2  

### Memoization, performance posture, and React Compiler

React’s docs emphasize memoization APIs as **performance optimizations** (not correctness mechanisms): `memo` and `useCallback` both explicitly say you should only rely on them for performance; if code breaks without them, fix the underlying issue first. citeturn15search7turn15search11  

React Compiler’s current positioning:

- Compiler is a build-time tool that “automatically optimizes” through memoization and can surface “Rules of React” diagnostics via ESLint. citeturn3view1turn2search24turn15search24  
- React docs recommend relying on the compiler for memoization in **new code**, using `useMemo`/`useCallback` when you need precise control; for existing code, remove memoization only with careful testing. citeturn15search5turn15search4  
- Compiler v1.0 is announced as stable and production-ready, battle-tested in major apps at entity["company","Meta","technology company"], and accompanied by compiler-powered lint rules integrated into `eslint-plugin-react-hooks` presets. citeturn3view1turn4view4  

### Accessibility and inclusive UX (a11y)

For a front-end team talk, treat accessibility as **semantic-first** and “ARIA when necessary,” grounded in standards:

- The W3C WAI-ARIA Authoring Practices describe how to use ARIA to make rich web apps accessible and give patterns beyond the ARIA spec. citeturn17search1  
- MDN notes that `role="button"` identifies an element as a button but does not provide keyboard handling—you should typically use native `<button>` instead. citeturn17search2turn17search26  
- React’s `useId` is positioned as generating unique IDs for accessibility attributes and includes cautions (e.g., don’t use it for `use()` cache keys; IDs may change during rendering). citeturn21search2turn13search6  

### Testing strategy aligned with React’s direction

React 19’s upgrade guide explicitly recommends reconsidering shallow rendering (it depends on internals and can block upgrades) and suggests migrating to `@testing-library/react` (and/or the React Native variant). citeturn7view2  
Testing Library’s own documentation frames its goal as user-centric testing: “the more your tests resemble the way your software is used, the more confidence they can give you,” while avoiding implementation details. citeturn14search2turn14search5turn14search8  

## Common caveats, anti-patterns, and failure modes

### Concurrency and Strict Mode surprises

- Strict Mode double-invokes certain functions in development to surface impurity and cleanup bugs; React documents extra re-renders and re-running effects and ref callbacks in dev. citeturn15search0turn9search20turn16view3  
- Effects must be resilient: the `useEffect` reference explicitly says Strict Mode runs an extra setup+cleanup cycle before the first “real” setup, and recommends implementing cleanup if it causes problems. citeturn16view3  
- Transition limitations: React’s reference reiterates transitions can’t control text inputs, and multiple transitions may be batched (a limitation). It also documents a current limitation requiring wrapping `set` calls after awaited async work in an additional `startTransition`. citeturn12view1turn12view0turn21search4  

### Suspense misconceptions

React explicitly warns:

- Suspense does not detect data fetched inside Effects or event handlers. citeturn10search0turn23view1  
- Suspense-enabled data fetching without an opinionated framework is “not yet supported,” with unstable/undocumented requirements for data sources. citeturn10search0turn23view1  

### Server Components and Server Functions coupling risks

- React says Server Components are stable in React 19, but framework/bundler implementation APIs may break between React 19.x minors; implementers should pin versions or use canary. citeturn3view3turn22view3  
- `cache()` is only for use with Server Components (per React reference). `cacheSignal()` in 19.2 builds a lifecycle hook around that caching lifetime. citeturn10search1turn23view2  

### Anti-pattern patterns that become more expensive in React 18/19

- **Using Effects to “compute derived state”**: React’s “You Might Not Need an Effect” argues this is inefficient (extra render + effect cycle) and more error-prone. citeturn16view2turn16view3  
- **Disabling Hooks lint rules to “solve” dependency problems**: React 19.2 positions `useEffectEvent` as a way to avoid re-running effects unnecessarily while keeping dependency correctness. citeturn4view1turn23view2  
- **Shallow rendering / tests depending on React internals**: React 19 upgrade guide warns it can block upgrades and nudges toward Testing Library. citeturn7view2turn14search2  
- **Dependence on React internals in production**: React 19 upgrade guide warns libraries using internal APIs may block upgrades and recommends removing such dependencies. citeturn7view4  

### Risk register (team-facing)

| Risk | Likelihood | Impact | Why it happens | Mitigation |
|---|---:|---:|---|---|
| React 19 migration breaks due to removed legacy APIs | Medium | High | React 19 removes legacy context APIs, string refs, `findDOMNode`, `ReactDOM.hydrate`, shallow renderer export, etc. citeturn7view1turn7view2turn7view3 | Upgrade to 18.3 first, run codemods, fix warnings, update tests and DOM refs |
| Suspense adoption stalls / becomes inconsistent | High | Medium | Suspense data fetching needs “Suspense-enabled” sources; ad hoc sources are unsupported/unstable citeturn10search0turn10search6 | Choose a lane: server-state lib OR framework-integrated Suspense; avoid fetch-in-effect + Suspense mismatches |
| RSC lock-in to a specific framework/bundler | Medium | High | RSC implementation APIs may break between React minors for bundler/framework implementers citeturn3view3turn22view3 | Treat RSC as architecture; pin React versions; evaluate framework maturity; keep a client-only escape hatch plan |
| Memoization strategy becomes inconsistent across codebase | Medium | Medium | Mixed manual memoization + compiler adoption; removal can change compilation output citeturn15search5turn3view1 | Decide “compiler-first” policy; only add manual memoization after measurement; document exceptions |
| CRA-based apps fall behind | Medium | Medium | React officially deprecated CRA for new apps and encourages frameworks or build tools citeturn10search2 | Plan migration to Vite/Parcel/RSBuild or a framework; align with React 19 toolchain |

## Migration guidance and team-level recommendations

### Migration checklist (React 18 → 19, with team guardrails)

Use this as the “engineering plan slide.”

**Preparation**

- Upgrade to **React 18.3** first (React states it is identical to 18.2 but adds warnings for deprecated APIs and other changes needed for React 19). citeturn6view2  
- Ensure you are using the **modern JSX transform** (React 19 requires it for ref-as-prop and JSX performance improvements). citeturn6view2  
- Update `eslint-plugin-react-hooks` to a modern version (React 19.2: v6 changes recommended presets and supports Effect Events and compiler rules). citeturn4view4turn23view2  

**Codebase breaks you should search and fix**

- Remove/replace deprecated or removed APIs:
  - `propTypes` checks in React package are removed and silently ignored; `defaultProps` is removed for function components (use default parameters). citeturn7view0turn6view3  
  - Legacy context (`contextTypes`, `getChildContext`) removed. citeturn6view3  
  - String refs removed. citeturn6view3  
  - `react-test-renderer/shallow` removed; reconsider shallow rendering. citeturn7view2  
  - `react-dom/test-utils` `act` moved to `react`. citeturn7view2  
  - `ReactDOM.hydrate` removed; use `hydrateRoot`. citeturn7view3  
  - `unmountComponentAtNode` removed; use `root.unmount()`. citeturn7view3  
  - `findDOMNode` removed; use DOM refs. citeturn7view3  
- Expect production error logging changes: React 19 changes how render errors are reported and adds `onUncaughtError` / `onCaughtError` root options for custom error handling. citeturn7view0  
- If you load React via script tags, note UMD builds are removed in React 19; React recommends ESM-based CDN usage for script-tag loading. citeturn7view4  

**Tooling & CI recommendations**

- Enforce Hooks rules strictly; don’t suppress dependency warnings as a standard practice. Prefer structural fixes or `useEffectEvent` where appropriate. citeturn16view3turn4view1  
- Add CI checks that block:
  - React 18.3 deprecation warnings surfacing in tests/build logs (treat as errors)
  - `react-test-renderer` usage if you want to align with React 19’s direction (it is deprecated and switched to concurrent rendering) citeturn8view0  
- Adopt a consistent test strategy around user-centric tests (Testing Library), as both React and Testing Library discourage testing internals. citeturn7view2turn14search2turn14search8

### Build tooling recommendation: CRA deprecation and modern setups

React deprecated Create React App for new apps and encourages migration to frameworks or build tools like Vite, Parcel, or RSBuild; it cites CRA’s lack of maintainers and production limitations. citeturn10search2  

For a team recommendation, frame it as: “We will not start new apps on CRA; we will schedule migration for existing CRA apps as part of the React 19 upgrade window.”

### Incremental adoption strategy (features, not just versions)

A pragmatic rollout sequence for many teams:

1. **Reach React 18.3** and clean up warnings (low risk; high leverage). citeturn6view2  
2. **Upgrade to React 19**; validate removals and root error handling changes. citeturn7view0turn7view3  
3. **Adopt Actions for forms and mutations**, starting with a single workflow to learn pending/optimistic/error behavior. citeturn22view0turn22view1turn9search19  
4. **Introduce `useEffectEvent`** where dependency arrays are forcing expensive reconnections or you’re tempted to disable the lint rule. citeturn4view1turn23view2  
5. **Evaluate React Compiler** for performance + lint diagnostics; start with “compiler lint rules only,” then enable compilation on a subset of packages. citeturn3view1turn15search5  
6. **Only then consider RSC** (if relevant), because it changes architecture and build pipeline; follow React’s guidance on pinning versions for implementers. citeturn3view3turn22view3  

## Code snippets and visuals for your talk

Below are **12 maximum** copy‑pastable snippets designed to map directly to slide points. Each is intentionally short.

### Actions with `useTransition` (and the current async limitation)

```jsx
import { useState, useTransition } from "react";

function CheckoutForm({ updateQuantity }) {
  const [qty, setQty] = useState(1);
  const [isPending, startTransition] = useTransition();

  function onSubmit(nextQty) {
    startTransition(async () => {
      const saved = await updateQuantity(nextQty);

      // Current limitation: wrap setState after await:
      startTransition(() => setQty(saved));
    });
  }

  return (
    <button disabled={isPending} onClick={() => onSubmit(qty + 1)}>
      {isPending ? "Saving…" : `Qty: ${qty}`}
    </button>
  );
}
```

React documents Actions and the “wrap updates after await” limitation. citeturn12view0turn12view1  

### `<form action={fn}>` and `useActionState` for pending + error

```jsx
import { useActionState } from "react";

async function updateNameAction(prevError, formData) {
  const name = formData.get("name");
  const res = await fetch("/api/name", { method: "POST", body: formData });
  if (!res.ok) return "Update failed";
  return null;
}

export function ChangeNameForm() {
  const [error, submitAction, isPending] = useActionState(updateNameAction, null);

  return (
    <form action={submitAction}>
      <input name="name" />
      <button disabled={isPending}>{isPending ? "Updating…" : "Update"}</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
```

React 19 introduces Actions + `useActionState` and supports passing functions to form `action`. citeturn22view0turn9search19turn9search0  

### `useFormStatus` (pending state scoped to the nearest form)

```jsx
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? "Submitting…" : "Submit"}</button>;
}

export function App({ actionFn }) {
  return (
    <form action={actionFn}>
      <SubmitButton />
    </form>
  );
}
```

`useFormStatus` reports status of the last form submission. citeturn9search8  

### `useOptimistic` for instant UI feedback during a form action

```jsx
import { useOptimistic } from "react";

export function Rename({ currentName, onSaved }) {
  const [optimisticName, setOptimisticName] = useOptimistic(currentName);

  async function submitAction(formData) {
    const next = formData.get("name");
    setOptimisticName(next);
    const res = await fetch("/api/name", { method: "POST", body: formData });
    onSaved(await res.text());
  }

  return (
    <form action={submitAction}>
      <p>Name (optimistic): {optimisticName}</p>
      <input name="name" />
    </form>
  );
}
```

React 19 introduces `useOptimistic` for optimistic updates in Actions/forms. citeturn22view1turn21search0  

### `useEffectEvent` to avoid re-running effects when “event values” change

```jsx
import { useEffect, useEffectEvent } from "react";

function ChatRoom({ roomId, theme, createConnection }) {
  const onConnected = useEffectEvent(() => {
    // Always sees latest theme without forcing reconnection:
    console.log("Connected with theme:", theme);
  });

  useEffect(() => {
    const conn = createConnection(roomId);
    conn.on("connected", () => onConnected());
    conn.connect();
    return () => conn.disconnect();
  }, [roomId]); // Effect Events are not dependencies

  return null;
}
```

React 19.2 explains this pattern and warns against disabling lint rules. citeturn4view1turn23view2  

### Anti-pattern: derived state in an effect

```jsx
// ❌ Anti-pattern: derived state causes extra render + effect work
function FullName({ first, last }) {
  const [full, setFull] = useState("");

  useEffect(() => {
    setFull(`${first} ${last}`);
  }, [first, last]);

  return <p>{full}</p>;
}
```

React’s guidance discourages unnecessary effects for transforming data. citeturn16view2turn16view3  

### Preferred: derive during render

```jsx
// ✅ Prefer: compute derived data during render
function FullName({ first, last }) {
  const full = `${first} ${last}`;
  return <p>{full}</p>;
}
```

This aligns with “avoid redundant state” guidance. citeturn16view1turn16view2  

### Suspense caveat: data in Effects won’t trigger Suspense

```jsx
// ❌ Suspense will NOT “wait” for this fetch:
function Albums() {
  const [albums, setAlbums] = useState(null);

  useEffect(() => {
    fetch("/api/albums").then(r => r.json()).then(setAlbums);
  }, []);

  if (!albums) return "Loading (manual)…";
  return albums.map(a => <p key={a.id}>{a.title}</p>);
}
```

React states Suspense does not detect data fetched in an Effect or event handler. citeturn10search0turn16view3  

### `use()` with Suspense (works only with supported patterns)

```jsx
import { Suspense, use } from "react";

function Comments({ promise }) {
  const comments = use(promise); // suspends until resolved
  return comments.map(c => <p key={c.id}>{c.text}</p>);
}

export function Page({ commentsPromise }) {
  return (
    <Suspense fallback="Loading comments…">
      <Comments promise={commentsPromise} />
    </Suspense>
  );
}
```

React 19 introduces `use()` to read a promise in render; Suspense supports reading cached promises with `use`. citeturn22view1turn10search0turn10search17  

### `useSyncExternalStore` for external store subscriptions

```jsx
import { useSyncExternalStore } from "react";
import { store } from "./store";

export function OnlineUsers() {
  const users = useSyncExternalStore(store.subscribe, store.getSnapshot);
  return <span>{users.length} online</span>;
}
```

React’s reference says this is the hook to subscribe to external stores. citeturn13search0  

### React 19 “ref as prop” pattern (forwardRef becoming unnecessary)

```jsx
function MyInput({ ref, ...props }) {
  return <input ref={ref} {...props} />;
}

// Usage:
<MyInput ref={inputRef} placeholder="Type…" />;
```

React 19 allows `ref` as a normal prop; `forwardRef` is described as no longer necessary and slated for deprecation. citeturn22view2turn9search17turn9search9  

### `<Activity>` pre-render hidden UI (navigation “warmup”)

```jsx
import { Activity } from "react";

export function Shell({ showNext }) {
  return (
    <Activity mode={showNext ? "visible" : "hidden"}>
      <NextPage />
    </Activity>
  );
}
```

React 19.2 introduces `<Activity>` with `visible`/`hidden`; hidden mode unmounts effects and defers updates. citeturn4view0turn23view1  

### Mermaid diagram: modern component-data flow (client + server + Actions)

```mermaid
flowchart LR
  UI[Client Components] -->|event / submit| A[Action / Transition]
  A -->|pending + optimistic UI| UI
  A -->|call Server Function ("use server")| SF[Server Function]
  SF --> DB[(DB / API)]
  DB --> SF
  SF -->|result| UI

  subgraph RSC[Server Components Layer]
    SC[Server Components] -->|fetch + cache()| DB
    SC -->|render to stream| SSR[SSR / Prerender / Resume]
  end

  SSR --> UI
```

This is consistent with React’s descriptions of Server Components, Server Functions, Actions, and form actions. citeturn3view3turn9search10turn22view0turn4view3  

## Proposed 30–45 minute talk plan

### Slide plan with timing, speaker notes, and demo ideas

**Total target: ~40 minutes + Q&A (5 minutes)**

**Intro and why now (3 minutes)**  
Slide: “React 18 → 19.2: what changed in the programming model”  
Speaker notes: Establish that React 18 is the “baseline,” but React 19 introduces “Actions” and 19.2 adds Activity + `useEffectEvent`, plus Compiler maturity. Use the timeline slide. citeturn11search3turn3view2turn4view0turn3view1  
Demo suggestion: none.

**Modern React primitives (12 minutes)**  
Slides:
- “Concurrent rendering baseline: roots, batching, transitions”  
- “Transitions and Actions: pending, optimistic, error handling”  
- “Suspense: what it does and what it *doesn’t* do”  
Speaker notes:
- Explain new root APIs and why ReactDOM.render is legacy; connect to future concurrency. citeturn18search15turn18search0turn18search19  
- Show the `useTransition` snippet and explicitly state the async-after-await limitation. citeturn12view0turn12view1  
- Explain Suspense “enabled sources only” and why fetch-in-effect doesn’t suspend. citeturn10search0turn16view3  
Demo suggestion:  
- Small UI with a slow “updateQuantity” request. Toggle Action vs non-Action to show UX difference; show pending indicator behavior. citeturn12view0turn22view0  

**React 19 / 19.2 features that change how we code (10 minutes)**  
Slides:
- “Forms as Actions (`<form action={fn}>`, `useActionState`, `useFormStatus`)”  
- “Effect hygiene: `useEffectEvent`”  
- “Activity boundaries and partial prerendering (server rendering evolution)”  
Speaker notes:
- Walk through the form snippet(s). Emphasize that Actions unify pending, optimistic updates, and error recovery patterns. citeturn22view0turn9search19turn9search8  
- Use `useEffectEvent` to show “stop disabling lint rules” story. citeturn4view1turn23view2  
- Mention Activity’s `hidden` behavior and why it’s a new “pre-render warmup” lever; mention partial prerendering and resume APIs as server-side capabilities (and that they are in `react-dom/server`/`react-dom/static`). citeturn4view0turn4view3turn11search5  
Demo suggestion:  
- A “ChatRoom reconnects on theme change” demo; fix it using `useEffectEvent`. citeturn4view1  

**Best practices refresher (10 minutes)**  
Slides:
- “State discipline: avoid redundant state, scale with reducer+context”  
- “Memoization: compiler-first, measure-first”  
- “Testing and a11y: align with React direction”  
Speaker notes:
- Use React’s state structure principles and reducer+context scaling story. citeturn16view1turn13search3turn14search1  
- Explain that memoization APIs are performance-only and React Compiler reduces the need for manual memoization; keep manual memoization for precision and after measurement. citeturn15search7turn15search5turn3view1  
- Testing: React warns shallow rendering can block upgrades and recommends Testing Library; Testing Library’s user-centric principle. citeturn7view2turn14search2turn14search5  
- Accessibility: semantic elements first; ARIA practices when needed; `useId` for accessible linking. citeturn17search1turn17search2turn21search2  
Demo suggestion:  
- Show an example test that queries by role/label; show how it encourages accessibility. citeturn14search2turn14search8  

**Migration and organizational guidance (5 minutes)**  
Slides:
- “React 18.3 → 19 migration checklist (one-day warning cleanup)”  
- “Team guardrails: lint, CI, build tools (CRA sunset)”  
Speaker notes:
- Highlight 18.3 warnings-first approach, modern JSX transform requirement, removed APIs, and test renderer deprecations. citeturn6view2turn7view2turn7view3  
- Mention CRA deprecation for new apps; recommend modern toolchain migration plan. citeturn10search2  
Demo suggestion: none.

**Q&A (5 minutes)**  
Suggested Q&A topics anchored to real decision points:
- “Should we adopt Actions everywhere or only for forms/mutations first?” citeturn22view0turn9search19  
- “When is Suspense worth it vs TanStack Query / SWR?” citeturn10search0turn19search39turn20search0  
- “Do we want React Compiler now, lint rules only, or full compilation?” citeturn3view1turn15search5turn4view4  
- “Is RSC in scope for our product architecture?” (Discuss version pinning and framework coupling risks.) citeturn3view3turn22view3  

