"use client";

import Link from "next/link";
import { Sandpack } from "@codesandbox/sandpack-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const conditionalContextExample = `import { createContext, use, useState } from "react";

const ThemeContext = createContext("light");

function Rule({ show }) {
  if (!show) {
    return <p style={{ color: "#78716c" }}>Rule hidden</p>;
  }

  const theme = use(ThemeContext);

  return (
    <div
      style={{
        border: 0,
        height: 4,
        borderRadius: 999,
        background: theme === "dark" ? "#0f172a" : "#f59e0b",
      }}
    />
  );
}

export default function App() {
  const [showRule, setShowRule] = useState(true);
  const [theme, setTheme] = useState("dark");

  return (
    <ThemeContext value={theme}>
      <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
        <p>Unlike useContext, use(context) can be called conditionally.</p>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button
            onClick={() => setShowRule((value) => !value)}
            style={{
              padding: "10px 14px",
              borderRadius: 12,
              border: "none",
              background: "#0f766e",
              color: "white",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            {showRule ? "Hide rule" : "Show rule"}
          </button>

          <button
            onClick={() =>
              setTheme((value) => (value === "dark" ? "light" : "dark"))
            }
            style={{
              padding: "10px 14px",
              borderRadius: 12,
              border: "1px solid #d6d3d1",
              background: "white",
              color: "#1c1917",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Toggle theme ({theme})
          </button>
        </div>

        <Rule show={showRule} />
      </div>
    </ThemeContext>
  );
}
`;

const suspensePromiseExample = `import { Suspense, use } from "react";

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const productPromise = wait(1200).then(() => ({
  name: "Starter plan",
  seats: 3,
  status: "Ready to ship",
}));

function ProductDetails({ productPromise }) {
  const product = use(productPromise);

  return (
    <div style={{ padding: 16, borderRadius: 16, border: "1px solid #d6d3d1", background: "#fff" }}>
      <h3 style={{ marginTop: 0 }}>{product.name}</h3>
      <p>Seats: {product.seats}</p>
      <p style={{ marginBottom: 0 }}>Status: {product.status}</p>
    </div>
  );
}

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui", padding: 20 }}>
      <Suspense fallback={<p>Loading product details...</p>}>
        <ProductDetails productPromise={productPromise} />
      </Suspense>
    </div>
  );
}
`;

const catchFallbackExample = `import { Suspense, use } from "react";

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const announcementPromise = wait(900)
  .then(() => Promise.reject(new Error("Network error")))
  .catch(() => {
    return "No announcement available right now.";
  });

function Announcement({ announcementPromise }) {
  const announcement = use(announcementPromise);
  return <p style={{ margin: 0 }}>{announcement}</p>;
}

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui", padding: 20 }}>
      <Suspense fallback={<p>Checking announcements...</p>}>
        <Announcement announcementPromise={announcementPromise} />
      </Suspense>
    </div>
  );
}
`;

const providerPitfallExample = `import { createContext, use } from "react";

const ThemeContext = createContext("light");

function Panel() {
  const theme = use(ThemeContext);

  return (
    <ThemeContext value="dark">
      <div style={{ fontFamily: "system-ui", padding: 20 }}>
        <p>Read value: {theme}</p>
        <p style={{ color: "#7f1d1d" }}>
          This still reads "light" because use(context) only looks upward,
          not at providers created later in the same component.
        </p>
      </div>
    </ThemeContext>
  );
}

export default function App() {
  return <Panel />;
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

export default function UseHookPage() {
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
              use
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
              <code className="rounded bg-background px-1.5 py-0.5 font-mono text-sm">
                use(resource)
              </code>{" "}
              reads a resource during render. In React 19.2, that resource can
              be a Promise or a context. The hook is designed for
              Suspense-driven async rendering and for more flexible context
              reads than <code className="font-mono">useContext</code>.
            </p>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <PrincipleCard
            title="What it was created for"
            body="It gives React a standard way to read Promises and context during render so loading, fallback UI, and errors can be coordinated with Suspense and Error Boundaries."
          />
          <PrincipleCard
            title="What problem it solves"
            body="It replaces split async patterns where data logic lives in effects and loading flags. It also allows context reads inside loops and conditionals, which useContext cannot do."
          />
          <PrincipleCard
            title="What makes it different"
            body="Unlike most hooks, use can be called in loops and conditionals. But it still must be called from a component or a custom hook."
          />
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">API reference</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-7 text-muted-foreground">
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 font-mono text-sm text-amber-950">
                const value = use(resource)
              </div>
              <p>
                Pass either a Promise or a context object. If the Promise is
                still pending, the component suspends and the nearest{" "}
                <code className="font-mono">&lt;Suspense&gt;</code> fallback
                renders.
              </p>
              <p>
                If the Promise rejects, the nearest Error Boundary handles it.
                If the resource is a context, React reads the closest matching
                provider above the current component.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">When to use it</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>
                Use it when a component must read a Promise or context directly
                during render and you want React to coordinate loading and
                errors.
              </p>
              <p>
                Good fits include reading a Promise handed down from a Server
                Component, or reading context from inside a loop or conditional.
              </p>
              <p>
                If you are fetching directly inside a Server Component, React’s
                docs still recommend{" "}
                <code className="font-mono">async/await</code> as the default
                choice.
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
                Prefer server-created Promises
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                The React docs recommend creating Promises in Server Components
                and passing them down. That keeps them stable across client
                re-renders.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Wrap Promise reads in Suspense
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                A pending Promise will suspend. Without a Suspense boundary, the
                user experience is incomplete.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Pair Promise reads with an Error Boundary or a Promise fallback
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Rejections should be handled intentionally, either with an Error
                Boundary or by converting the Promise into a resolved fallback
                value using <code className="font-mono">.catch()</code>.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Use it when conditional context reads are genuinely useful
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                This is where <code className="font-mono">use(context)</code> is
                meaningfully more flexible than{" "}
                <code className="font-mono">useContext</code>.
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
                  Do not call it outside a component or custom hook.
                </strong>{" "}
                It is flexible, but it still must run in React-controlled render
                code.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">•</span>
              <span>
                <strong className="text-slate-900">
                  Do not wrap use in try/catch.
                </strong>{" "}
                React explicitly documents this as unsupported. Use an Error
                Boundary or Promise <code className="font-mono">.catch()</code>{" "}
                instead.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">•</span>
              <span>
                <strong className="text-slate-900">
                  Do not create fresh Promises in Client Components on every
                  render.
                </strong>{" "}
                That recreates the resource repeatedly and can cause unnecessary
                suspensions or loops.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">•</span>
              <span>
                <strong className="text-slate-900">
                  Do not expect same-component providers to affect the current
                  use(context) call.
                </strong>{" "}
                Like <code className="font-mono">useContext</code>, React only
                looks upward.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">•</span>
              <span>
                <strong className="text-slate-900">
                  Do not overuse it in Server Components where async/await is
                  simpler.
                </strong>{" "}
                React 19.2 recommends <code className="font-mono">await</code>{" "}
                as the default when you are already inside a Server Component.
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
              title="1. Conditional context read"
              description="The main flexibility benefit over useContext: use(context) can be called inside a conditional branch."
              code={conditionalContextExample}
              tone="good"
              height={320}
            />
          </div>

          <div className="mb-8">
            <SandpackCard
              title="2. Promise + Suspense"
              description="A Promise passed into a component is read with use(). While it is pending, Suspense shows a fallback."
              code={suspensePromiseExample}
              tone="good"
              height={340}
            />
          </div>

          <div className="mb-8">
            <SandpackCard
              title="3. Rejected Promise with a fallback value"
              description="Instead of try/catch around use(), convert the rejected Promise into a resolved fallback with .catch()."
              code={catchFallbackExample}
              tone="default"
              height={320}
            />
          </div>

          <SandpackCard
            title="4. Pitfall: provider in the same component"
            description="use(context) only reads providers above the current component. A provider created later in the same render does not affect this call."
            code={providerPitfallExample}
            tone="bad"
            height={300}
          />
        </section>

        <section className="space-y-6">
          <h2 className="flex items-center gap-2 text-2xl font-semibold text-amber-500">
            <span className="text-3xl">📌</span> Summary
          </h2>
          <Card className="border-border/70 shadow-sm">
            <CardContent className="space-y-4 pt-6 text-sm leading-7 text-muted-foreground">
              <p>
                <code className="font-mono">use(resource)</code> is React&apos;s
                render-time reader for Promises and context.
              </p>
              <p>
                Reach for it when Suspense-driven async rendering or conditional
                context reads are the real requirement.
              </p>
              <p>
                Keep the mental model strict: Promise reads want Suspense and
                error handling, and server-created Promises are preferred over
                client-created ones.
              </p>
            </CardContent>
          </Card>
        </section>

        <p className="text-sm text-muted-foreground">
          Research used for this page: official React docs plus the local notes
          in <code className="font-mono">docs/use</code>.
        </p>
      </div>
    </main>
  );
}
