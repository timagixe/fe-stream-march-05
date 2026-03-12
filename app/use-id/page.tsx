"use client";

import Link from "next/link";
import { Sandpack } from "@codesandbox/sandpack-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const labeledFieldExample = `import { useId } from "react";

function EmailField({ label, hint }) {
  const hintId = useId();
  const inputId = useId();

  return (
    <div style={{ display: "grid", gap: 8 }}>
      <label htmlFor={inputId} style={{ fontWeight: 600 }}>
        {label}
      </label>
      <input
        id={inputId}
        type="email"
        aria-describedby={hintId}
        placeholder="name@company.com"
        style={{
          width: "100%",
          padding: 10,
          borderRadius: 12,
          border: "1px solid #d6d3d1",
        }}
      />
      <p id={hintId} style={{ margin: 0, color: "#57534e", fontSize: 14 }}>
        {hint}
      </p>
    </div>
  );
}

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 24 }}>
      <EmailField
        label="Work email"
        hint="We will use this to send billing reminders."
      />
      <EmailField
        label="Backup email"
        hint="Use another address in case the primary inbox is unavailable."
      />
    </div>
  );
}
`;

const sharedPrefixExample = `import { useId } from "react";

function ContactForm() {
  const id = useId();

  return (
    <form style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
      <div>
        <label htmlFor={id + "-first"} style={{ display: "block", marginBottom: 8, fontWeight: 600 }}>
          First name
        </label>
        <input
          id={id + "-first"}
          style={{ width: "100%", padding: 10, borderRadius: 12, border: "1px solid #d6d3d1" }}
        />
      </div>

      <div>
        <label htmlFor={id + "-last"} style={{ display: "block", marginBottom: 8, fontWeight: 600 }}>
          Last name
        </label>
        <input
          id={id + "-last"}
          style={{ width: "100%", padding: 10, borderRadius: 12, border: "1px solid #d6d3d1" }}
        />
      </div>

      <div>
        <label htmlFor={id + "-role"} style={{ display: "block", marginBottom: 8, fontWeight: 600 }}>
          Role
        </label>
        <input
          id={id + "-role"}
          style={{ width: "100%", padding: 10, borderRadius: 12, border: "1px solid #d6d3d1" }}
        />
      </div>
    </form>
  );
}

export default function App() {
  return <ContactForm />;
}
`;

const ariaControlsExample = `import { useId, useState } from "react";

export default function App() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, color: "#1c1917" }}>
      <button
        aria-controls={panelId}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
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
        {open ? "Hide filters" : "Show filters"}
      </button>

      {open && (
        <div
          id={panelId}
          style={{
            marginTop: 16,
            padding: 16,
            borderRadius: 16,
            border: "1px solid #99f6e4",
            background: "#f0fdfa",
          }}
        >
          <h3 style={{ marginTop: 0 }}>Filters</h3>
          <label style={{ display: "block", marginBottom: 12 }}>
            <input type="checkbox" defaultChecked /> Open issues only
          </label>
          <label style={{ display: "block" }}>
            <input type="checkbox" /> Assigned to me
          </label>
        </div>
      )}
    </div>
  );
}
`;

const wrongUsageExample = `import { useId } from "react";

const users = [
  { id: "u1", name: "Ada" },
  { id: "u2", name: "Linus" },
  { id: "u3", name: "Margaret" },
];

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui", padding: 20 }}>
      <p style={{ color: "#7f1d1d" }}>
        Wrong: useId should not be used for list keys.
      </p>

      <ul>
        {users.map((user) => (
          <li key={useId()}>{user.name}</li>
        ))}
      </ul>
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

export default function UseIdPage() {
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
              useId
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
              <code className="rounded bg-background px-1.5 py-0.5 font-mono text-sm">
                useId()
              </code>{" "}
              generates unique IDs for DOM relationships, especially
              accessibility attributes. It exists so reusable components can
              safely connect things like labels, descriptions, and controls
              without colliding IDs or causing server/client hydration
              mismatches.
            </p>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <PrincipleCard
            title="What it was created for"
            body="It was added to solve the problem of unique IDs in reusable components, especially when rendering on the server and hydrating on the client."
          />
          <PrincipleCard
            title="What problem it solves"
            body="Hardcoded IDs duplicate easily, and random IDs can mismatch across SSR and hydration. useId gives React-controlled IDs that remain safe for these DOM relationships."
          />
          <PrincipleCard
            title="What it is not for"
            body="It is not a source of business identity. Do not use it for list keys, database IDs, cache keys, or general-purpose unique identifiers."
          />
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">API reference</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-7 text-muted-foreground">
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 font-mono text-sm text-amber-950">
                const id = useId()
              </div>
              <p>
                Call it at the top level of a component. It takes no parameters
                and returns a unique string for that hook call in that component
                instance.
              </p>
              <p>
                In practice, you usually pass that string to attributes such as{" "}
                <code className="font-mono">id</code>,{" "}
                <code className="font-mono">htmlFor</code>,{" "}
                <code className="font-mono">aria-describedby</code>,{" "}
                <code className="font-mono">aria-labelledby</code>, or{" "}
                <code className="font-mono">aria-controls</code>.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">When to use it</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>
                Use it when you need a stable relationship between DOM elements
                and that relationship must stay unique even if the component is
                rendered multiple times.
              </p>
              <p>
                Typical examples are form labels, hint text, error text,
                disclosure buttons, and ARIA-linked UI.
              </p>
              <p>
                If one component needs several related IDs, generate one base ID
                and derive suffixes from it.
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
                Use it to connect accessible markup
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                The most common use is linking labels, hints, errors, and
                controls to the correct element.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Prefer one base ID for related elements
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Calling <code className="font-mono">useId()</code> once and
                creating suffixes like <code className="font-mono">-label</code>{" "}
                or <code className="font-mono">-hint</code> keeps the component
                easier to follow.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Prefer refs for imperative DOM access
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                If your goal is focusing an input or reading a DOM node from JS,
                that is usually a <code className="font-mono">useRef</code>{" "}
                problem, not a <code className="font-mono">useId</code> problem.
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
                  Do not use it for list keys.
                </strong>{" "}
                Keys should come from your data.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">•</span>
              <span>
                <strong className="text-slate-900">
                  Do not call it inside loops or conditions.
                </strong>{" "}
                It is a Hook and follows the Rules of Hooks.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">•</span>
              <span>
                <strong className="text-slate-900">
                  Do not use it for cache keys or general uniqueness.
                </strong>{" "}
                It is not a durable data identifier.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">•</span>
              <span>
                <strong className="text-slate-900">
                  SSR still requires matching trees.
                </strong>{" "}
                The server and client must render the same structure for IDs to
                line up during hydration.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">•</span>
              <span>
                <strong className="text-slate-900">
                  It currently cannot be used in async Server Components.
                </strong>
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
              title="1. Label + input + hint text"
              description="The main use case. Each field gets its own IDs, so rendering the component twice does not create collisions."
              code={labeledFieldExample}
              tone="good"
              height={330}
            />
          </div>

          <div className="mb-8">
            <SandpackCard
              title="2. One base ID with suffixes"
              description="A component that needs several related IDs can use one shared prefix and append clear suffixes."
              code={sharedPrefixExample}
              tone="good"
              height={340}
            />
          </div>

          <div className="mb-8">
            <SandpackCard
              title="3. aria-controls for a disclosure panel"
              description="useId also fits ARIA relationships outside forms, such as a button controlling a panel."
              code={ariaControlsExample}
              tone="default"
              height={360}
            />
          </div>

          <SandpackCard
            title="4. Wrong: using useId for list keys"
            description="This is both a Rules of Hooks violation and the wrong mental model. Keys must come from the data itself."
            code={wrongUsageExample}
            tone="bad"
            height={280}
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
                Use <code className="font-mono">useId()</code> when the browser
                markup needs unique relationships that are local to a component
                instance.
              </p>
              <p>
                That usually means accessibility: labels, descriptions, panels,
                and related controls.
              </p>
              <p>
                Do not treat it as an app-level identifier. If identity comes
                from your data, use the data. If imperative access comes from
                JavaScript, use refs.
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
