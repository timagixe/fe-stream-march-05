"use client";

import Link from "next/link";
import { Sandpack } from "@codesandbox/sandpack-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const slowListExample = `import { useDeferredValue, useState } from "react";

function SlowList({ text }) {
  const items = Array.from({ length: 120 }, (_, index) => \`\${text || "Item"} #\${index + 1}\`);

  return (
    <ul style={{ display: "grid", gap: 8, padding: 0, listStyle: "none", margin: 0 }}>
      {items.map((item) => {
        const start = performance.now();
        while (performance.now() - start < 2) {
          // Artificially slow each row so the defer is obvious.
        }

        return (
          <li
            key={item}
            style={{
              padding: "8px 10px",
              borderRadius: 10,
              border: "1px solid #e7e5e4",
              background: "white",
            }}
          >
            {item}
          </li>
        );
      })}
    </ul>
  );
}

export default function App() {
  const [text, setText] = useState("");
  const deferredText = useDeferredValue(text);
  const isStale = text !== deferredText;

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
      <label style={{ display: "grid", gap: 8 }}>
        <span>Type quickly. The input stays urgent; the list lags on purpose.</span>
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Filter the slow list"
          style={{
            padding: "10px 12px",
            borderRadius: 12,
            border: "1px solid #d6d3d1",
          }}
        />
      </label>

      <div
        style={{
          opacity: isStale ? 0.45 : 1,
          transition: isStale ? "opacity 160ms linear" : "opacity 0s linear",
          maxHeight: 280,
          overflow: "auto",
        }}
      >
        <SlowList text={deferredText} />
      </div>
    </div>
  );
}
`;

const initialValueExample = `import { useDeferredValue, useState } from "react";

const products = [
  "React Compiler notes",
  "Suspense patterns",
  "Server Components",
  "Transition debugging",
  "Action forms",
  "Activity API",
];

function ProductList({ query }) {
  const visible = products.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 8 }}>
      {visible.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function App() {
  const [query, setQuery] = useState("react");
  const deferredQuery = useDeferredValue(query, "");

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
      <p style={{ margin: 0 }}>
        React 19 added an optional initialValue. On the first render, the input can
        show the real query while the deferred subtree starts from a stable fallback.
      </p>

      <label style={{ display: "grid", gap: 8 }}>
        <span>Search query</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          style={{
            padding: "10px 12px",
            borderRadius: 12,
            border: "1px solid #d6d3d1",
          }}
        />
      </label>

      <div style={{ border: "1px solid #e7e5e4", borderRadius: 16, padding: 16 }}>
        <p style={{ marginTop: 0 }}>
          rendered query: <b>{query}</b>
        </p>
        <p>
          deferred query: <b>{deferredQuery || "(initial empty state)"}</b>
        </p>
        <ProductList query={deferredQuery} />
      </div>
    </div>
  );
}
`;

const objectPitfallExample = `import { useDeferredValue, useState } from "react";

function Visualizer({ filters }) {
  return (
    <pre
      style={{
        margin: 0,
        padding: 16,
        borderRadius: 16,
        background: "#fafaf9",
        border: "1px solid #e7e5e4",
      }}
    >
      {JSON.stringify(filters, null, 2)}
    </pre>
  );
}

export default function App() {
  const [query, setQuery] = useState("react");

  // Avoid this pattern in real code. This object is recreated on every render.
  const deferredFilters = useDeferredValue({ query, limit: 10 });

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
      <label style={{ display: "grid", gap: 8 }}>
        <span>Fresh object created during render</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          style={{
            padding: "10px 12px",
            borderRadius: 12,
            border: "1px solid #d6d3d1",
          }}
        />
      </label>

      <p style={{ margin: 0, color: "#991b1b" }}>
        Because the object identity changes every render, React treats it as a new
        deferred value each time. Prefer primitives or stable objects.
      </p>

      <Visualizer filters={deferredFilters} />
    </div>
  );
}
`;

function PrincipleCard({ title, body }: { title: string; body: string }) {
  return (
    <Card className="border-border/70 shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-6 text-muted-foreground">{body}</p>
      </CardContent>
    </Card>
  );
}

type SandpackCardProps = {
  title: string;
  description: string;
  code: string;
  tone?: "default" | "good" | "bad";
  height?: number;
};

function SandpackCard({
  title,
  description,
  code,
  tone = "default",
  height = 340,
}: SandpackCardProps) {
  const toneClassName =
    tone === "good"
      ? "border-emerald-200 bg-emerald-50/70"
      : tone === "bad"
        ? "border-rose-200 bg-rose-50/70"
        : "border-amber-200 bg-amber-50/70";

  return (
    <Card className={`overflow-hidden border ${toneClassName}`}>
      <CardHeader className="gap-3">
        <CardTitle className="text-xl">{title}</CardTitle>
        <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
          {description}
        </p>
      </CardHeader>
      <CardContent>
        <div className="overflow-hidden rounded-2xl border border-black/10">
          <Sandpack
            template="react"
            files={{
              "/App.js": code,
            }}
            customSetup={{
              dependencies: { react: "19.2.4", "react-dom": "19.2.4" },
            }}
            options={{
              showLineNumbers: true,
              editorHeight: height,
              showNavigator: true,
            }}
            theme="light"
          />
        </div>
      </CardContent>
    </Card>
  );
}

function SourceLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-sm font-medium text-amber-700 underline decoration-amber-300 underline-offset-4 hover:text-amber-900"
    >
      {children}
    </a>
  );
}

export default function UseDeferredValuePage() {
  return (
    <main className="min-h-[calc(100vh-97px)] bg-[linear-gradient(180deg,rgba(255,251,235,0.85),rgba(255,255,255,1)_28%,rgba(248,250,252,1)_100%)] px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-12">
        <section className="space-y-6">
          <Link
            href="/"
            className="inline-flex items-center text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Back to home
          </Link>

          <div className="space-y-4">
            <Badge
              variant="secondary"
              className="rounded-full border border-amber-200 bg-amber-100 px-3 py-1 text-amber-900"
            >
              React 18 + 19 guide
            </Badge>
            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              useDeferredValue
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
              Defer a non-urgent subtree so urgent updates like typing stay
              responsive. In React 19, the hook also accepts an optional{" "}
              <code className="rounded bg-background px-1.5 py-0.5 font-mono text-sm">
                initialValue
              </code>{" "}
              for the first render.
            </p>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <PrincipleCard
            title="Interruptible, not delayed"
            body="The deferred render is background work React can restart. This is not a fixed debounce timer."
          />
          <PrincipleCard
            title="Urgent input stays fresh"
            body="Keep the controlled input bound to the real state. Pass the deferred value only to the expensive subtree."
          />
          <PrincipleCard
            title="React 19 adds initialValue"
            body="The second argument lets the first render start from a stable fallback value before deferred updates catch up."
          />
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">API reference</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-7 text-muted-foreground">
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 font-mono text-sm text-amber-950">
                const deferredValue = useDeferredValue(value, initialValue?)
              </div>
              <p>
                React 18 shipped the hook on March 29, 2022 with the core
                deferral behavior. React 19 added the optional{" "}
                <code className="font-mono">initialValue</code> parameter on
                December 5, 2024.
              </p>
              <p>
                On updates, React first keeps rendering with the previous
                deferred value, then retries the subtree in the background with
                the new value. If newer urgent work arrives, that background
                render can be interrupted and restarted.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">Version timeline</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-7 text-muted-foreground">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                <p className="font-medium text-foreground">React 18.0.0</p>
                <p>
                  <code className="font-mono">useDeferredValue(value)</code>
                </p>
                <p className="mt-2">
                  Introduced the hook for concurrent, interruptible deferral of
                  non-urgent rendering work.
                </p>
              </div>
              <div className="rounded-2xl border border-sky-200 bg-sky-50 p-4">
                <p className="font-medium text-foreground">React 19.0.0</p>
                <p>
                  <code className="font-mono">
                    useDeferredValue(value, initialValue)
                  </code>
                </p>
                <p className="mt-2">
                  Added an initial first-render value so the subtree can start
                  from a predictable baseline before the deferred update runs.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-2">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-amber-500">
            <span className="text-3xl">+</span> Best practices
          </h2>
          <div className="space-y-4 text-slate-700">
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Defer the slow consumer, not the controlled input
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Keep typing bound to the live state. Feed the expensive chart,
                list, or results pane with the deferred value.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Pair it with Suspense when the deferred subtree can suspend
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                React keeps showing the old deferred content instead of flashing
                the fallback, which is one of the main UX wins from the docs.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Use primitives or stable object identities
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Fresh objects created during render defeat the point and cause
                unnecessary background rerenders.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Reach for initialValue only when first-render stability matters
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                It is useful when the mounted subtree should start from a known
                fallback instead of immediately inheriting a costly initial
                value.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-2">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-amber-500">
            <span className="text-3xl">!</span> Caveats
          </h2>
          <ul className="space-y-4 text-slate-700">
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">-</span>
              <span>
                <strong className="text-slate-900">
                  It is not a debounce or throttle.
                </strong>{" "}
                React does not wait for a fixed timeout before retrying the
                deferred render.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">-</span>
              <span>
                <strong className="text-slate-900">
                  It does not prevent network requests by itself.
                </strong>{" "}
                If every keystroke triggers a fetch, you still need a caching or
                request strategy.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">-</span>
              <span>
                <strong className="text-slate-900">
                  Updates already inside a Transition are not deferred again.
                </strong>{" "}
                React documents that the hook returns the new value immediately
                in that case.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">-</span>
              <span>
                <strong className="text-slate-900">
                  Background Effects wait for commit.
                </strong>{" "}
                Effects from the deferred render do not fire until that render
                actually lands on screen.
              </span>
            </li>
          </ul>
        </section>

        <section className="mb-2">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-amber-500">
            <span className="text-3xl">*</span> Interactive examples
          </h2>

          <div className="mb-8">
            <SandpackCard
              title="1. Keep typing responsive while a slow list lags"
              description="This mirrors the docs' main performance story: urgent text input updates immediately, while the expensive list rerenders in the background."
              code={slowListExample}
              tone="good"
              height={360}
            />
          </div>

          <div className="mb-8">
            <SandpackCard
              title="2. React 19 initialValue on the first render"
              description="The input mounts with a real value, but the deferred subtree starts from an empty initial state. This is the dedicated React 19 addition."
              code={initialValueExample}
              tone="default"
              height={340}
            />
          </div>

          <SandpackCard
            title="3. Pitfall: passing a fresh object every render"
            description="The docs warn against constructing a new object in render and immediately deferring it. The identity changes every time, so React keeps starting over."
            code={objectPitfallExample}
            tone="bad"
            height={330}
          />
        </section>

        <section className="space-y-6">
          <h2 className="flex items-center gap-2 text-2xl font-semibold text-amber-500">
            <span className="text-3xl">=</span> Sources
          </h2>
          <Card className="border-border/70 shadow-sm">
            <CardContent className="space-y-4 pt-6 text-sm leading-7 text-muted-foreground">
              <p>
                This page uses the local notes in{" "}
                <code className="font-mono">
                  docs/use-deferred-value-and-initial-value-support
                </code>{" "}
                plus the official React reference and release notes.
              </p>
              <div className="flex flex-col gap-2">
                <SourceLink href="https://react.dev/reference/react/useDeferredValue">
                  react.dev: useDeferredValue reference
                </SourceLink>
                <SourceLink href="https://github.com/facebook/react/releases/tag/v18.0.0">
                  React 18.0.0 release notes
                </SourceLink>
                <SourceLink href="https://github.com/facebook/react/releases/tag/v19.0.0">
                  React 19.0.0 release notes
                </SourceLink>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
