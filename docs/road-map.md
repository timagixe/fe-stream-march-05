# React 19+ Talk — Roadmap & Slide Guideline

Short guideline for your speech on React features since v19. Details and code in [deep-research-report.md](./deep-research-report.md).

---

## 1. Intro — Why now (~3 min)

**Slide:** React 18 → 19.2: what changed in the programming model

- React 18 = baseline (concurrent rendering, batching, transitions, streaming SSR).
- React 19 = Actions, async UX, Server Components, ref-as-prop.
- React 19.2 = Activity, `useEffectEvent`, Compiler v1.0.
- **Say:** Use the timeline (report has Mermaid). No demo.

---

## 2. Modern React primitives (~12 min)

**Slide A — Concurrent baseline**  
Roots, batching, transitions

- New root: `createRoot` / `hydrateRoot`; `ReactDOM.render` is legacy.
- Automatic batching.
- Transitions: `startTransition`, `useTransition`, `useDeferredValue` — non-blocking, can’t control text input.

**Slide B — Transitions & Actions**  
Pending, optimistic, errors

- Actions = async functions in transitions; built-in pending/optimistic/error.
- Show `useTransition` + async snippet; mention limitation: wrap `setState` after `await` in another `startTransition`.

**Slide C — Suspense: what it does and doesn’t do**

- Suspense only works with *Suspense-enabled* sources (e.g. `use()`, `lazy`, framework integrations).
- Fetch in `useEffect` or event handlers does **not** trigger Suspense.
- “Suspense for data without a framework is not yet supported.”

**Demo idea:** Small UI with slow “updateQuantity”; compare Action vs non-Action, show pending state.

---

## 3. React 19 / 19.2 — What changes how we code (~10 min)

**Slide A — Forms as Actions**

- `<form action={fn}>`, `useActionState`, `useFormStatus`.
- Actions unify pending, optimistic updates, error handling.
- Walk form snippets from report.

**Slide B — Effect hygiene: `useEffectEvent`**

- Split “event logic” from effect deps; avoid re-running effect when only “event values” change.
- Message: prefer `useEffectEvent` over disabling the lint rule.

**Slide C — Activity & server rendering evolution**

- `<Activity>` with `visible` / `hidden`; hidden = pre-render without running effects.
- Partial prerendering: `prerender` → `resume` (CDN shell + streaming).
- Brief mention of `cacheSignal` (RSC) and Performance Tracks in DevTools.

**Demo idea:** ChatRoom that reconnects on theme change; fix with `useEffectEvent`.

---

## 4. Best practices refresher (~10 min)

**Slide A — State discipline**

- Minimal state; derive in render; avoid redundant state.
- Complex/action-driven: reducer + context.

**Slide B — Memoization: compiler-first, measure-first**

- `memo` / `useCallback` = performance only; fix logic first if things break without them.
- React Compiler v1.0 = production-ready; use for new code; keep manual memo when you need precision.

**Slide C — Testing & a11y**

- Testing: shallow rendering can block upgrades; prefer Testing Library, user-centric tests.
- A11y: semantic HTML first; ARIA when needed; `useId` for accessible IDs.

**Demo idea:** One test by role/label to show Testing Library + a11y link.

---

## 5. Migration & guardrails (~5 min)

**Slide A — 18.3 → 19 checklist**

- Upgrade to **React 18.3 first** (warnings only).
- Require modern JSX transform.
- Remove: legacy context, string refs, `findDOMNode`, `ReactDOM.hydrate`, shallow renderer, etc. (full list in report).

**Slide B — Team guardrails**

- Enforce Hooks rules; use `useEffectEvent` instead of disabling lint.
- CI: treat 18.3 deprecation warnings as errors; consider blocking `react-test-renderer`.
- CRA deprecated for new apps; plan move to Vite/Parcel/RSBuild or a framework.

---

## 6. Q&A (~5 min)

**Suggested topics (from report):**

- Actions everywhere vs forms/mutations first?
- When is Suspense worth it vs TanStack Query / SWR?
- React Compiler: now, lint-only, or full compilation?
- Is RSC in scope? (Version pinning, framework coupling.)

---

## Quick reference — Key messages

| Theme | One-liner |
|-------|------------|
| Effects | “Escape hatch” — only for syncing with external systems. |
| Async UX | Prefer Transitions + Actions + Suspense; know their limits. |
| RSC | Architecture choice; framework/bundler APIs may break between minors. |
| Compiler | Production-ready; compiler-first for memoization in new code. |
| Upgrade | 18.3 first (warnings), then 19; tooling + CI together. |

---

*Total target: ~40 min + 5 min Q&A. All code snippets and risk register are in the deep-research-report.*
