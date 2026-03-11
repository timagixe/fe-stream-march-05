"use client";

import Link from "next/link";
import { Sandpack } from "@codesandbox/sandpack-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const providerShorthandExample = `import { createContext, useContext, useState } from "react";

const ThemeContext = createContext("light");

function Toolbar() {
  const theme = useContext(ThemeContext);

  return (
    <div
      style={{
        padding: 16,
        borderRadius: 16,
        border: "1px solid #d6d3d1",
        background: theme === "dark" ? "#111827" : "#fff7ed",
        color: theme === "dark" ? "#f9fafb" : "#7c2d12",
      }}
    >
      Theme from context: <b>{theme}</b>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState("dark");

  return (
    <ThemeContext value={theme}>
      <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
        <p style={{ margin: 0 }}>
          In React 19, the context object itself can be rendered as the provider.
        </p>

        <button
          onClick={() =>
            setTheme((value) => (value === "dark" ? "light" : "dark"))
          }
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
          Toggle theme
        </button>

        <Toolbar />
      </div>
    </ThemeContext>
  );
}
`;

const useContextExample = `import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

function Header() {
  const currentUser = useContext(AuthContext);

  return (
    <div style={{ padding: 16, borderRadius: 16, border: "1px solid #d6d3d1" }}>
      {currentUser ? (
        <>
          <p style={{ marginTop: 0 }}>Signed in as <b>{currentUser.name}</b></p>
          <p style={{ marginBottom: 0, color: "#57534e" }}>
            useContext is the default way to consume context in regular components.
          </p>
        </>
      ) : (
        <p style={{ margin: 0 }}>No user</p>
      )}
    </div>
  );
}

export default function App() {
  const [signedIn, setSignedIn] = useState(true);

  return (
    <AuthContext value={signedIn ? { name: "Taylor" } : null}>
      <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
        <button
          onClick={() => setSignedIn((value) => !value)}
          style={{
            width: "fit-content",
            padding: "10px 14px",
            borderRadius: 12,
            border: "1px solid #d6d3d1",
            background: "white",
            cursor: "pointer",
          }}
        >
          Toggle session
        </button>

        <Header />
      </div>
    </AuthContext>
  );
}
`;

const useHookContextExample = `import { createContext, use, useState } from "react";

const ThemeContext = createContext("light");

function AccentLine({ visible }) {
  if (!visible) {
    return <p style={{ margin: 0, color: "#78716c" }}>Accent hidden</p>;
  }

  const theme = use(ThemeContext);

  return (
    <div
      style={{
        height: 6,
        borderRadius: 999,
        background: theme === "dark" ? "#22c55e" : "#f59e0b",
      }}
    />
  );
}

export default function App() {
  const [theme, setTheme] = useState("dark");
  const [visible, setVisible] = useState(true);

  return (
    <ThemeContext value={theme}>
      <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
        <p style={{ margin: 0 }}>
          React can also consume context with use(context). The main advantage is
          that it can run inside a conditional branch.
        </p>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button
            onClick={() => setVisible((value) => !value)}
            style={{
              padding: "10px 14px",
              borderRadius: 12,
              border: "none",
              background: "#1d4ed8",
              color: "white",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Toggle line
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
              cursor: "pointer",
            }}
          >
            Toggle theme
          </button>
        </div>

        <AccentLine visible={visible} />
      </div>
    </ThemeContext>
  );
}
`;

const consumerExample = `import { createContext, useState } from "react";

const ThemeContext = createContext("light");

function LegacyButton() {
  return (
    <ThemeContext.Consumer>
      {(theme) => (
        <button
          style={{
            padding: "10px 14px",
            borderRadius: 12,
            border: "none",
            background: theme === "dark" ? "#111827" : "#f59e0b",
            color: "white",
            fontWeight: 600,
          }}
        >
          Legacy consumer reads: {theme}
        </button>
      )}
    </ThemeContext.Consumer>
  );
}

export default function App() {
  const [theme, setTheme] = useState("dark");

  return (
    <ThemeContext value={theme}>
      <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
        <p style={{ margin: 0 }}>
          Consumer still works, but it is a legacy pattern. New code should prefer useContext.
        </p>

        <button
          onClick={() =>
            setTheme((value) => (value === "dark" ? "light" : "dark"))
          }
          style={{
            width: "fit-content",
            padding: "10px 14px",
            borderRadius: 12,
            border: "1px solid #d6d3d1",
            background: "white",
            cursor: "pointer",
          }}
        >
          Toggle theme
        </button>

        <LegacyButton />
      </div>
    </ThemeContext>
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
        : "border-sky-200 bg-sky-50/80";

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
      className="font-medium text-sky-700 underline decoration-sky-300 underline-offset-4 hover:text-sky-900"
    >
      {children}
    </a>
  );
}

export default function ContextPage() {
  return (
    <main className="min-h-[calc(100vh-97px)] bg-[linear-gradient(180deg,rgba(240,249,255,0.92),rgba(255,255,255,1)_30%,rgba(248,250,252,1)_100%)] px-6 py-10">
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
              className="rounded-full border border-sky-200 bg-sky-100 px-3 py-1 text-sky-900"
            >
              React 19.0.0+
            </Badge>
            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              Context consumption starting in React 19
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
              Starting in React 19, the context object itself can be rendered as
              the provider with <code className="font-mono">&lt;Context value=...&gt;</code>.
              From there, context can be consumed with{" "}
              <code className="font-mono">useContext(Context)</code>, with{" "}
              <code className="font-mono">use(Context)</code> when conditional
              reads matter, or with the legacy{" "}
              <code className="font-mono">&lt;Context.Consumer&gt;</code>.
            </p>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <PrincipleCard
            title="Provider changed in React 19"
            body="You can render the context object directly as the provider. Before React 19, the provider form was Context.Provider."
          />
          <PrincipleCard
            title="Default consumer remains useContext"
            body="For regular component reads, useContext is still the recommended and simplest way to consume context."
          />
          <PrincipleCard
            title="use(context) is the flexible option"
            body="If the read must happen in a loop or conditional branch, use(context) is the React 19-era option that removes the normal hook placement restriction."
          />
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">What changed</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-7 text-muted-foreground">
              <div className="rounded-2xl border border-sky-200 bg-sky-50 p-4 font-mono text-sm text-sky-950">
                {`<ThemeContext value={theme}>...</ThemeContext>`}
              </div>
              <p>
                This provider shorthand is the dedicated React 19 change called
                out in the release notes and the context docs.
              </p>
              <p>
                The context object still does not store live state by itself.
                It only identifies which provider and consumers belong together.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">Consumption options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>
                <code className="font-mono">useContext(Context)</code>: default
                choice for straightforward reads.
              </p>
              <p>
                <code className="font-mono">use(Context)</code>: useful when the
                read must happen conditionally.
              </p>
              <p>
                <code className="font-mono">&lt;Context.Consumer&gt;</code>:
                still supported, but legacy and rarely the right choice for new
                code.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-2">
          <h2 className="mb-6 text-2xl font-semibold text-sky-700">
            Best practices
          </h2>
          <div className="space-y-4 text-slate-700">
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Create context outside components
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                The docs still expect <code className="font-mono">createContext</code>{" "}
                to run at module scope, not inside a render.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Treat the default value as a static fallback
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                It only applies when no matching provider exists above the
                reader. It does not update over time by itself.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Prefer useContext unless flexibility is required
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                The newer provider syntax does not replace{" "}
                <code className="font-mono">useContext</code>. It only changes
                how values are provided.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-2">
          <h2 className="mb-6 text-2xl font-semibold text-sky-700">
            Caveats
          </h2>
          <ul className="space-y-4 text-slate-700">
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">•</span>
              <span>
                <strong className="text-slate-900">
                  React 19 changed provider syntax, not the core lookup rules.
                </strong>{" "}
                Context readers still use the closest matching provider above
                them in the tree.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">•</span>
              <span>
                <strong className="text-slate-900">
                  A provider created later in the same component does not affect
                  an earlier read.
                </strong>{" "}
                Reads only search upward.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">•</span>
              <span>
                <strong className="text-slate-900">
                  Consumer remains supported but should stay legacy.
                </strong>{" "}
                It is mainly useful when maintaining older code.
              </span>
            </li>
          </ul>
        </section>

        <section className="mb-2">
          <h2 className="mb-6 text-2xl font-semibold text-sky-700">
            Interactive examples
          </h2>

          <div className="mb-8">
            <SandpackCard
              title="1. React 19 provider shorthand"
              description="The context object itself is rendered as the provider, and a child consumes the value with useContext."
              code={providerShorthandExample}
              tone="good"
              height={330}
            />
          </div>

          <div className="mb-8">
            <SandpackCard
              title="2. Standard consumption with useContext"
              description="This is still the default consumption path for most components."
              code={useContextExample}
              tone="good"
              height={330}
            />
          </div>

          <div className="mb-8">
            <SandpackCard
              title="3. Conditional consumption with use(context)"
              description="When the context read must happen inside a branch, use(context) is more flexible than useContext."
              code={useHookContextExample}
              tone="default"
              height={360}
            />
          </div>

          <SandpackCard
            title="4. Legacy Context.Consumer"
            description="Still valid, but included here mostly to show the full set of consumption patterns you may see in codebases."
            code={consumerExample}
            tone="bad"
            height={340}
          />
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-sky-700">Sources</h2>
          <Card className="border-border/70 shadow-sm">
            <CardContent className="space-y-4 pt-6 text-sm leading-7 text-muted-foreground">
              <p>
                Primary source in this repo:{" "}
                <code className="font-mono">docs/context/react-dev-article.md</code>
              </p>
              <p>
                Release note referenced for the React 19 provider shorthand:{" "}
                <SourceLink href="https://github.com/facebook/react/releases/tag/v19.0.0">
                  React 19.0.0 release notes
                </SourceLink>
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
