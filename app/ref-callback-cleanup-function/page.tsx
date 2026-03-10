"use client";

import Link from "next/link";
import { Sandpack } from "@codesandbox/sandpack-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const scrollOnAttachExample = `function scrollIntoViewOnAttach(node) {
  node?.scrollIntoView({ behavior: "smooth", block: "center" });
}

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
      <p style={{ margin: 0, color: "#57534e" }}>
        This callback only needs the DOM node, so it can live outside the component.
      </p>

      <div
        style={{
          height: 160,
          overflow: "auto",
          border: "1px solid #d6d3d1",
          borderRadius: 16,
          padding: 12,
          background: "#fafaf9",
        }}
      >
        <div style={{ height: 180 }} />
        <input
          ref={scrollIntoViewOnAttach}
          defaultValue="I scroll into view when attached"
          style={{
            width: "100%",
            padding: 10,
            borderRadius: 12,
            border: "1px solid #d6d3d1",
          }}
        />
        <div style={{ height: 180 }} />
      </div>
    </div>
  );
}
`;

const resizeObserverExample = `import { useCallback, useState } from "react";

export default function App() {
  const [height, setHeight] = useState(0);
  const [details, setDetails] = useState(false);

  const measuredRef = useCallback((node) => {
    if (!node) {
      return;
    }

    const observer = new ResizeObserver(([entry]) => {
      setHeight(Math.round(entry.contentRect.height));
    });

    observer.observe(node);

    return () => {
      console.log("cleanup node");
      observer.disconnect();
    };
  }, []);

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
      <button
        onClick={() => setDetails((value) => !value)}
        style={{
          width: "fit-content",
          padding: "10px 14px",
          borderRadius: 12,
          border: "none",
          background: "#0f766e",
          color: "white",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        {details ? "Hide extra text" : "Show extra text"}
      </button>

      <div
        ref={measuredRef}
        style={{
          border: "1px solid #99f6e4",
          background: "#f0fdfa",
          borderRadius: 16,
          padding: 16,
        }}
      >
        <h3 style={{ marginTop: 0 }}>Measured card</h3>
        <p>Observed height: {height}px</p>
        {details ? (
          <p style={{ marginBottom: 0 }}>
            ResizeObserver is attached in the ref callback and disconnected by the
            cleanup function when this node is replaced or removed.
          </p>
        ) : null}
      </div>
    </div>
  );
}
`;

const listRegistryExample = `import { useRef } from "react";

const team = [
  { id: "ada", name: "Ada" },
  { id: "grace", name: "Grace" },
  { id: "linus", name: "Linus" },
];

export default function App() {
  const itemsRef = useRef(new Map());

  function scrollTo(id) {
    const node = itemsRef.current.get(id);
    node?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {team.map((person) => (
          <button
            key={person.id}
            onClick={() => scrollTo(person.id)}
            style={{
              padding: "10px 14px",
              borderRadius: 12,
              border: "1px solid #d6d3d1",
              background: "white",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Scroll to {person.name}
          </button>
        ))}
      </div>

      <div
        style={{
          maxHeight: 110,
          overflow: "auto",
          border: "1px solid #d6d3d1",
          borderRadius: 16,
          padding: 12,
        }}
      >
        {team.map((person) => (
          <div
            key={person.id}
            ref={(node) => {
              if (!node) {
                return;
              }

              itemsRef.current.set(person.id, node);

              return () => {
                itemsRef.current.delete(person.id);
              };
            }}
            style={{
              marginBottom: 12,
              padding: 20,
              borderRadius: 16,
              background: "#fffbeb",
              border: "1px solid #fde68a",
            }}
          >
            <strong>{person.name}</strong>
            <p style={{ marginBottom: 0, color: "#57534e" }}>
              Cleanup removes stale nodes from the registry.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
`;

const unstableCallbackExample = `import { StrictMode, useState } from "react";

function Demo() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
      <p style={{ margin: 0, color: "#7f1d1d" }}>
        Open the console. Every re-render creates a new ref callback, so React cleans
        up the old one and attaches the new one.
      </p>

      <button
        onClick={() => setCount((value) => value + 1)}
        style={{
          width: "fit-content",
          padding: "10px 14px",
          borderRadius: 12,
          border: "none",
          background: "#b91c1c",
          color: "white",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        Re-render parent ({count})
      </button>

      <div
        ref={(node) => {
          if (!node) {
            console.log("legacy null detach");
            return;
          }

          console.log("attach node");

          return () => {
            console.log("cleanup node");
          };
        }}
        style={{
          padding: 16,
          borderRadius: 16,
          border: "1px solid #fecaca",
          background: "#fef2f2",
        }}
      >
        This ref callback is recreated on every render.
      </div>
    </div>
  );
}

export default function App() {
  return (
    <StrictMode>
      <Demo />
    </StrictMode>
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
  showConsole?: boolean;
};

function SandpackCard({
  title,
  description,
  code,
  tone = "default",
  height = 340,
  showConsole = false,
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
              showConsole,
            }}
            theme="light"
          />
        </div>
      </CardContent>
    </Card>
  );
}

export default function RefCallbackCleanupFunctionPage() {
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
              React 19.2 guide
            </Badge>
            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              Ref Callback Cleanup Function
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
              A ref callback cleanup function is the function you optionally
              return from a callback ref in React 19. React calls the callback
              when a node is attached, and calls the returned cleanup when that
              node is detached or the callback itself gets replaced.
            </p>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <PrincipleCard
            title="What it is"
            body="A callback ref can now return teardown logic, similar to an Effect cleanup. This keeps setup and cleanup attached to the same DOM node lifecycle."
          />
          <PrincipleCard
            title="What problem it solves"
            body="It removes a lot of awkward useRef plus useEffect wiring for node-specific work like observers, registries, measurements, and imperative browser APIs."
          />
          <PrincipleCard
            title="What it is not"
            body="It is not a replacement for every Effect. If the side effect does not depend on a specific node, putting it in a ref usually makes the code less clear."
          />
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">API reference</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-7 text-muted-foreground">
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 font-mono text-sm text-amber-950">
                {`<div ref={(node) => {\n  if (!node) return;\n  // setup work\n  return () => {\n    // cleanup work\n  };\n}} />`}
              </div>
              <p>
                When React attaches the node, it passes the DOM node into the
                callback. If the callback returns a function, React uses that as
                cleanup when the node is detached or when a different ref
                callback replaces the previous one.
              </p>
              <p>
                In React 19, this cleanup behavior also applies to class
                component refs and handles created with{" "}
                <code className="font-mono">useImperativeHandle</code>.
              </p>
              <p>
                For backward compatibility, React still calls the callback with{" "}
                <code className="font-mono">null</code> on detach when you did
                not return a cleanup function. The official docs note that this
                fallback will be removed in a future version.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">When to use it</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>
                Use it when setup is tightly coupled to a particular DOM node
                and the cleanup should happen exactly when that node goes away.
              </p>
              <p>
                Good fits include attaching observers, registering nodes in a{" "}
                <code className="font-mono">Map</code>, measuring DOM size,
                starting a node-specific animation, or running a one-time
                imperative action like{" "}
                <code className="font-mono">scrollIntoView()</code>.
              </p>
              <p>
                If the work is about document state, subscriptions, timers, data
                fetching, or anything not bound to a specific node, an Effect or
                a data library is usually the better abstraction.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">How to use it</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>
                1. Receive the node in the callback and bail out if the node is
                missing.
              </p>
              <p>
                2. Perform only the setup that belongs to that node: create an
                observer, register the element, or call the browser API you
                need.
              </p>
              <p>
                3. Return a cleanup function that disconnects, unregisters, or
                undoes whatever the setup did.
              </p>
              <p>
                4. Keep the callback identity stable if repeated teardown and
                setup on every parent re-render would be wasteful.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">React 19 caveats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>
                Strict Mode runs one extra setup and cleanup cycle for ref
                callbacks in development. That is intentional and helps expose
                missing teardown.
              </p>
              <p>
                If you create a new inline callback every render, React treats
                it as a different ref callback. The old one is cleaned up and
                the new one is attached again.
              </p>
              <p>
                TypeScript in React 19 rejects implicit returns like{" "}
                <code className="font-mono">
                  {"ref={(node) => (instance = node)}"}
                </code>{" "}
                because React cannot tell whether you meant to return cleanup
                logic.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-2">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-amber-500">
            <span className="text-3xl">✓</span> Best practices
          </h2>
          <div className="space-y-4 text-slate-700">
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Keep setup and teardown symmetrical
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                If the callback creates an observer, event binding, registry
                entry, or animation, the cleanup should undo that exact work.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Prefer stable function identity when possible
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                If the callback only depends on the node, move it outside the
                component. If it depends on component values, keep reattachment
                costs in mind.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Use callback refs for node work, not for generic app effects
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                They read cleanly when the work is about a specific element.
                They get confusing when used as a general replacement for
                Effects.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Store primitive measurements or clean registries carefully
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Ref callbacks can cause repeat setup during rerenders, so avoid
                update patterns that would create accidental render loops or
                stale node maps.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-2">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-amber-500">
            <span className="text-3xl">⚠️</span> Caveats and bad practices
          </h2>
          <ul className="space-y-4 text-slate-700">
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">•</span>
              <span>
                <strong className="text-slate-900">
                  Do not rely on inline callback identity being stable.
                </strong>{" "}
                A fresh function means teardown plus setup again on the next
                render.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">•</span>
              <span>
                <strong className="text-slate-900">
                  Do not treat the cleanup as optional if you allocate
                  something.
                </strong>{" "}
                Missing teardown can leak observers, registry entries, or
                DOM-related state.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">•</span>
              <span>
                <strong className="text-slate-900">
                  Do not use implicit returns in TypeScript ref callbacks.
                </strong>{" "}
                Write a block body instead so the callback clearly returns
                either nothing or an actual cleanup function.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">•</span>
              <span>
                <strong className="text-slate-900">
                  Do not move unrelated side effects into refs just to avoid
                  useEffect.
                </strong>{" "}
                If the logic is not tied to a node, the ref callback is the
                wrong tool.
              </span>
            </li>
          </ul>
        </section>

        <section className="mb-2">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-amber-500">
            <span className="text-3xl">⚡</span> Interactive examples
          </h2>

          <div className="mb-8">
            <SandpackCard
              title="1. Stable node callback for one-time DOM work"
              description="When the logic only needs the node, a stable function outside the component expresses the intent clearly and avoids unnecessary reattachment."
              code={scrollOnAttachExample}
              tone="good"
              height={350}
            />
          </div>

          <div className="mb-8">
            <SandpackCard
              title="2. ResizeObserver with teardown inside the ref"
              description="This is a strong React 19 use case: create node-specific browser infrastructure at attach time and disconnect it in the returned cleanup."
              code={resizeObserverExample}
              tone="good"
              height={390}
              showConsole
            />
          </div>

          <div className="mb-8">
            <SandpackCard
              title="3. Registry of multiple nodes with cleanup"
              description="Callback refs work well when you need to manage a collection of DOM nodes in a Map or array. Cleanup prevents stale entries."
              code={listRegistryExample}
              tone="default"
              height={430}
            />
          </div>

          <SandpackCard
            title="4. Caveat: unstable inline ref callback"
            description="This works, but it reattaches on every render. In Strict Mode you will also see the extra development-only setup and cleanup cycle."
            code={unstableCallbackExample}
            tone="bad"
            height={430}
            showConsole
          />
        </section>

        <section className="space-y-6">
          <h2 className="flex items-center gap-2 text-2xl font-semibold text-amber-500">
            <span className="text-3xl">📌</span> Summary
          </h2>
          <Card className="border-border/70 shadow-sm">
            <CardContent className="space-y-4 pt-6 text-sm leading-7 text-muted-foreground">
              <p>
                In React 19, callback refs can return cleanup functions, which
                makes them much more practical for DOM-bound setup and teardown.
              </p>
              <p>
                Reach for them when the work is specifically about a node. That
                usually leads to simpler code than spreading the same logic
                across <code className="font-mono">useRef</code> and{" "}
                <code className="font-mono">useEffect</code>.
              </p>
              <p>
                Keep the callback stable when possible, always mirror setup with
                cleanup, and remember that Strict Mode intentionally
                stress-tests this behavior in development.
              </p>
            </CardContent>
          </Card>
        </section>

        <p className="text-sm text-muted-foreground">
          Research used for this page: official React 19 docs and upgrade notes,
          plus the local research notes in{" "}
          <code className="font-mono">docs/ref-callback-function</code>.
        </p>
      </div>
    </main>
  );
}
